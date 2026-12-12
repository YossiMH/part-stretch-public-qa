// Synthetic practice rail. Set final_size to true to make the calculated reference.
final_size = false;
rail_length = final_size ? 120 : 100;
centers = final_size ? [5,60,115] : [5,50,95];
difference() {
    union() {
        translate([-5,0,0]) cube([10,4,rail_length]);
        for (center = centers) translate([-8,0,center-5]) cube([16,4,10]);
    }
    for (center = centers) translate([-3,-1,center-3]) cube([6,6,6]);
}
