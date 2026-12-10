// Synthetic cabinet-door hanger; dimensions in millimeters.
// Set gap=22 to generate the independent expected reference.
gap = 18;
union() {
    cube([4, 18, 38]);
    translate([gap + 4, 0, 14]) cube([4, 18, 24]);
    translate([0, 0, 34]) cube([gap + 8, 18, 4]);
}
