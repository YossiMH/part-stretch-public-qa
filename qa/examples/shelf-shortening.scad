// Synthetic 250 mm shelf-side practice model, not a third-party shelf.
// Choose "original", "fixed_spacing" or "closer_spacing".
version = "original";
length = version == "original" ? 250 : 240;
second_center = version == "closer_spacing" ? 165 : 175;
difference() {
    cube([length, 20, 4]);
    for (center = [35, second_center])
        translate([center-3, 7, -1]) cube([6, 6, 6]);
}
