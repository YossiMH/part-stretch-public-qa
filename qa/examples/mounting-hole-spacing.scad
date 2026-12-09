difference() {
    cube([60,16,4]);
    for (x = [7,47]) translate([x,8,-1]) cylinder(h=6, r=3, $fn=48);
}
