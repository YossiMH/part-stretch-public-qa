# Lengthen an STL electronics tray without changing its cable opening

Say a printed electronics tray is long enough for the circuit board but you need another 20 mm for cable slack. Scaling the whole tray changes the width, height, or lengthwise thickness of its end walls. You can instead lengthen a plain section of the tray, away from its end features.

This original practice tray has a rectangular cable notch at the far end. It is a synthetic demonstration, not a case designed for a particular circuit board or connector.

![Same-scale original and expected tray outlines, with the band and unchanged cable notch marked](cable-notch-tray.svg)

## Try the edit

1. [Download the original practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cable-notch-tray-original.stl) and open [Part Stretch](https://part-stretch-free.pages.dev/). Choose **Choose a file** and use the STL. Confirm that its dimensions are 80 × 40 × 16 mm; use millimeters.
2. Choose **Choose stretch region**, select **Across (X)**, and use **Enter exact positions**. Enter 30 and 50 mm as the band boundaries.
3. Enter 20 mm in **Change by**. Use **Drop an Anchor** and **Keep start end fixed**. The entire far end should move 20 mm along X; its cable notch should not change size.
4. Download the STL and open it in your slicer at 100% scale. Check the dimensions below. For the cable notch, measure between the opposing vertical sides and from its floor to the top edge of the wall. Check the end wall thickness along X.

| Dimension | Original | Expected |
| --- | ---: | ---: |
| Overall length | 80 mm | 100 mm |
| Overall width | 40 mm | 40 mm |
| Overall height | 16 mm | 16 mm |
| Interior length | 76 mm | 96 mm |
| End wall thickness | 2 mm | 2 mm |
| Cable notch width | 12 mm | 12 mm |
| Cable notch depth | 8 mm | 8 mm |

[Download the independent expected 100 mm reference STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cable-notch-tray-expected.stl) if you want to compare in the slicer. The two downloadable meshes were generated directly from the tray dimensions and checked for their bounding boxes, closed consistently oriented triangle edges, connected surface, cable-notch floor and opening, and solid volume. The reference is not an export from Part Stretch. The editor journey and a physical print of this specific example have not been checked.

The [OpenSCAD design](cable-notch-tray.scad) describes the original geometry; set its length to 100 to build the expected design independently.

## On your own electronics enclosure

Choose a band through a plain section of the base and side walls. Leave the connector cutouts, screw posts, snap tabs, and other fixed-size features completely outside it. Features on opposite sides of the band will move farther apart; that can be wrong for a board whose mounting holes must stay the same distance apart. If your enclosure has a separate lid, check the fit of both edited pieces. If a required feature crosses every possible band, use the original CAD model or a more selective mesh edit instead.

Check the clearances against your actual electronics and cables before printing. This example does not establish tolerances, enclosure safety, cooling, or strength.

You can do this manually for free in Blender with the [regional stretch instructions](https://part-stretch-free.pages.dev/resize-stl-keep-holes). If you try Part Stretch on your own file, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1), or email part-stretch@eager-olive.primitive.email. A few dimensions and a description of anything that went wrong will help. Please don't share a private model.
