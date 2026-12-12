// Dimensions in millimeters. Set extension to 0 for the original or 12
// for the independently constructed target. Both have the same two end shapes.
extension = 0;
linear_extrude(height = 3)
    polygon(points = [[0,-5],[8,-2],[28+extension,-2],[32+extension,2],[36+extension,2],[36+extension,6],[30+extension,6],[26+extension,2],[8,2],[0,5]]);
