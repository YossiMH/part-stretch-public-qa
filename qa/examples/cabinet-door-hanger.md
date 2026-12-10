# Widen the span of an STL cabinet-door hanger

An 18 mm clear opening is too narrow for a 22 mm door. Scaling the whole hanger along its span also makes the legs thicker. Instead, lengthen a plain section of the bridge between the legs.

This synthetic practice hanger is an illustration of the edit, not the original model from any forum thread or a load-rated hook.

![Side views at the same scale: a band in the bridge widens the clear span from 18 to 22 mm without changing either leg.](cabinet-door-hanger.svg)

## Try the edit

1. [Download the original practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cabinet-door-hanger-original.stl) and open it with **Choose a file** in [Part Stretch](https://part-stretch-free.pages.dev/). Use millimeters and confirm its original X × Y × Z size is 26 × 18 × 38 mm.
2. Choose **Choose stretch region**, select **Across (X)**, then **Enter exact positions**. Enter 10 and 16 mm for the band boundaries. Only the top bridge crosses this band.
3. Enter 4 mm in **Change by**. Use **Drop an Anchor** and **Keep start end fixed**. The right leg should move 4 mm along X.
4. Download and open your STL in your slicer at 100% scale. Check the distance between the inner faces of the legs (not the overall width) and measure the thickness of both legs and the bridge.

| Measurement | Original | Expected |
| --- | ---: | ---: |
| Outside span along X | 26 mm | 30 mm |
| Clear inside span along X | 18 mm | 22 mm |
| Width along Y | 18 mm | 18 mm |
| Height along Z | 38 mm | 38 mm |
| Each leg thickness | 4 mm | 4 mm |
| Bridge thickness | 4 mm | 4 mm |
| Selected band length | 6 mm | 10 mm |

[Download the independently generated expected STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cabinet-door-hanger-expected.stl) to compare with your export. Both supplied files were reopened by a separate triangle reader; the original and expected reference each have a connected, closed surface with consistently oriented triangles, and the measured volumes are 5,760 and 6,048 mm³. Cross-sections confirmed the spans and the leg and bridge thicknesses. The band lengths in the table describe the intended edit; the reference meshes have no band markings. The expected model was generated directly from its dimensions and is not a Part Stretch export. Neither the actual editor journey nor a physical print of this example has been checked.

The [OpenSCAD design](cabinet-door-hanger.scad) defines the same synthetic shape; change its gap from 18 to 22 to generate the reference design.

## On your own hanger

Measure the existing clear opening and the required opening, including whatever clearance your door and printing process require. Enter the difference in **Change by**. Put the entire band in the straight bridge, clear of both legs, catches, holes and any other details you want to keep. Everything crossing the band changes too. If the hanger has no suitable bridge section, use a more selective CAD edit.

You can also do this free in Bambu Studio by cutting through the middle of the bridge, moving one end by the required amount, filling the gap with a correctly sized solid, and assembling the pieces. The [manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) explains another approach. Check fit and material strength separately; the example dimensions do not establish a safe load or a clearance for a real cabinet.

Editing and downloading in Part Stretch are free without an account; the STL stays on your device. If you try it with your own file, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1) or email part-stretch@eager-olive.primitive.email. Please do not share private models.
