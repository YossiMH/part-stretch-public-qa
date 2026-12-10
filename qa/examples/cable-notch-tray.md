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

## Lengthen a matching lid

A case and a separate lid often need the same extra length, but they don't necessarily start at the same position in their respective STL files. Copying the same **Start** and **End** values into both files can put the stretch in the wrong place.

1. In your CAD or slicer, place copies of the original base and lid in their intended assembled positions. Check their orientation, mating edges, screw centers and any locating tabs. Choose a straight section that is clear of the features to keep on **both** pieces.
2. Export each part separately as STL, preserving the common orientation and coordinate system if your exporter allows it. Keep the originals. In Part Stretch, choose the same axis and units for both files.
3. Place the band at the same physical section of the assembled pair. The exact-position fields use coordinates in the STL, so account for any translation applied during separate exports. Use the same **Change by** amount and **Keep start end fixed** on both files, with the lower-coordinate ends on the same side of the assembly. Check the highlighted region on each part before accepting the edit.
4. Download each result. Bring the two STLs back into the slicer at 100% scale, reassemble them against the unchanged end, and check the fit before printing. In particular, check matching hole-center positions, the lip or groove, clearances, and the far-end fit. If the parts need to maintain fixed spacing for the circuit board or a gasket, confirm that spacing too.

### Example with a 1 mm lid overhang

These are illustrative dimensions, not a downloadable lid model or a tested editor export. Suppose the 80 mm base above occupies X = 0–80 mm and an 82 mm lid overhangs by 1 mm at each end, occupying X = −1–81 mm in assembly coordinates. The base's clear band is X = 30–50 mm. The same section is also clear on the lid.

| Measurement or setting (mm) | Base | Lid, common coordinates | Lid, exported 1 mm to the right |
| --- | ---: | ---: | ---: |
| Original X extent in each STL | 0–80 | −1–81 | 0–82 |
| Start / End | 30 / 50 | 30 / 50 | 31 / 51 |
| Change by | +20 | +20 | +20 |
| Expected overall length | 100 | 102 | 102 |

The final base should occupy X = 0–100 mm. After reassembling the lid in its original relative position, its expected extent is X = −1–101 mm. The original 1 mm overhang is preserved at both ends. The +1 mm in the last column is only the example export translation; don't assume your own exporter applies it. Measure the actual file coordinates, or use the visual selection to identify the corresponding physical section.

The same calculation applies to shortening a pair: enter the same negative change in both files, and keep the resulting band length positive. This works only when all the features that need to fit can be preserved or moved together by that regional edit. If you cannot find a suitable section in both pieces, edit the original CAD models or use a more selective mesh edit. A free manual alternative is the [cut-and-rejoin method](https://part-stretch-free.pages.dev/spacer). The complete paired-file editor and slicer journey has not been run for this illustrative case; check the actual assembled dimensions and print a small fit test if needed.

You can do this manually for free in Blender with the [regional stretch instructions](https://part-stretch-free.pages.dev/resize-stl-keep-holes). If you try Part Stretch on your own file, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1), or email part-stretch@eager-olive.primitive.email. A few dimensions and a description of anything that went wrong will help. Please don't share a private model.
