import { writeFileSync } from "node:fs";

function phoneMount(height) {
  if (height !== 28 && height !== 38) throw new Error("The reference heights are 28 and 38 mm.");
  const round = n => Math.round(n*1e6)/1e6;
  const capBottom=height-12, centers=[11,49], capCenter=height-6;
  const rings=centers.map(cx=>{
    const outer=[],inner=[];
    for(let i=0;i<16;i++){
      const angle=-3*Math.PI/4+i*Math.PI/8, dx=Math.cos(angle),dz=Math.sin(angle);
      const outerScale=6/Math.max(Math.abs(dx),Math.abs(dz));
      outer.push([round(cx+outerScale*dx),round(capCenter+outerScale*dz)]);
      inner.push([round(cx+3*dx),round(capCenter+3*dz)]);
    }
    return {outer,inner,bottom:outer.filter(p=>p[1]===capBottom).map(p=>p[0]).sort((a,b)=>a-b)};
  });
  const points=[0,...rings.flatMap(r=>r.bottom),60].sort((a,b)=>a-b);
  const faces=[];
  const tri=(a,b,c)=>faces.push([a,b,c]);
  function rectangle(left,right,bottom,top){
    const a=[left,bottom],b=[right,bottom],c=[right,top],d=[left,top];
    tri(a,b,c);tri(a,c,d);
  }
  for(let i=1;i<points.length;i++)rectangle(points[i-1],points[i],0,4);
  for(const {outer,inner,bottom} of rings){
    for(let i=1;i<bottom.length;i++)rectangle(bottom[i-1],bottom[i],4,capBottom);
    for(let i=0;i<16;i++){const next=(i+1)%16;tri(outer[i],outer[next],inner[next]);tri(outer[i],inner[next],inner[i]);}
  }
  const edges=new Map(), vertexKey=p=>p.join(",");
  for(const face of faces)for(let i=0;i<3;i++){
    const a=face[i],b=face[(i+1)%3],ak=vertexKey(a),bk=vertexKey(b),key=[ak,bk].sort().join(";");
    if(!edges.has(key))edges.set(key,[]);
    edges.get(key).push([a,b]);
  }
  const front=p=>[p[0],0,p[1]],back=p=>[p[0],4,p[1]], triangles=[];
  for(const [a,b,c] of faces)triangles.push([front(a),front(b),front(c)],[back(a),back(c),back(b)]);
  for(const entries of edges.values()){
    if(entries.length===1){const [a,b]=entries[0];triangles.push([front(a),back(a),back(b)],[front(a),back(b),front(b)]);}
    else if(entries.length!==2 || vertexKey(entries[0][0])!==vertexKey(entries[1][1]))throw new Error("Invalid planar edge.");
  }
  const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const closed=new Map(), minima=[Infinity,Infinity,Infinity],maxima=[-Infinity,-Infinity,-Infinity];let volume=0;
  const stl=["solid two_post_mount"];
  for(const [a,b,c] of triangles){
    const n=cross(sub(b,a),sub(c,a)),len=Math.hypot(...n);if(!(len>0))throw new Error("Degenerate triangle.");
    volume+=dot(a,cross(b,c))/6;
    stl.push(`  facet normal ${n.map(x=>round(x/len)).join(" ")}`,"    outer loop");
    for(const p of [a,b,c]){stl.push(`      vertex ${p.join(" ")}`);p.forEach((v,i)=>{minima[i]=Math.min(minima[i],v);maxima[i]=Math.max(maxima[i],v)});}
    stl.push("    endloop","  endfacet");
    for(const [p,q] of [[a,b],[b,c],[c,a]]){
      const pk=vertexKey(p),qk=vertexKey(q),key=[pk,qk].sort().join(";");
      const list=closed.get(key)||[];list.push(pk<qk?1:-1);closed.set(key,list);
    }
  }
  for(const signs of closed.values())if(signs.length!==2||signs[0]+signs[1]!==0)throw new Error("Nonmanifold or inconsistent triangle edge.");
  stl.push("endsolid two_post_mount","");
  const dimensions=maxima.map((v,i)=>v-minima[i]);
  const theoretical=4*(60*4+2*(12*(height-4)-16*9*Math.sin(Math.PI/8)/2));
  if(dimensions.join(",")!==`60,4,${height}`||Math.abs(volume-theoretical)>0.001)throw new Error(`Unexpected geometry ${volume} vs ${theoretical}`);
  for(const ring of rings){
    const xs=ring.inner.map(p=>p[0]), zs=ring.inner.map(p=>p[1]);
    if(Math.max(...xs)-Math.min(...xs)!==6||Math.max(...zs)-Math.min(...zs)!==6)throw new Error("Incorrect hole dimensions.");
  }
  return {stl:stl.join("\n"),dimensions,volume,triangles:triangles.length,ringCoordinates:rings.map(r=>r.inner)};
}

function checkPair(original,target) {
  if(Math.abs(target.volume-original.volume-960)>1e-6)throw new Error("Incorrect added material.");
  for(let i=0;i<2;i++)for(let j=0;j<16;j++){const a=original.ringCoordinates[i][j],b=target.ringCoordinates[i][j];if(Math.abs(a[0]-b[0])>1e-8||Math.abs(a[1]+10-b[1])>1e-8)throw new Error("Hole contour changed.");}
}

const original=phoneMount(28),target=phoneMount(38);
checkPair(original,target);
writeFileSync(new URL("two-post-mount-original.stl",import.meta.url),original.stl);
writeFileSync(new URL("two-post-mount-expected.stl",import.meta.url),target.stl);
