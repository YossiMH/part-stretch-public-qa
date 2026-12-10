// Original synthetic practice tray; dimensions in millimeters.
// Set length=100 for the independent dimensional reference.
// No third-party model, specific electronics fit or print claim.
length = 80;
difference() {
    cube([length, 40, 16]);
    translate([2, 2, 2]) cube([length-4, 36, 15]);
    translate([length-2, 14, 8]) cube([3, 12, 9]);
}
