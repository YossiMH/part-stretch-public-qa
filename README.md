# Part Stretch — stretch one section of an STL without scaling the whole model

[Open Part Stretch](https://part-stretch-free.pages.dev/) to stretch or shorten one section of an existing STL model. Features completely outside the selected section retain their shape and size, though their spacing can change if they are on opposite sides of the section. Editing and downloading are free, and no account is required. Guest model processing stays on your device.

**A real example:** A Bambu Studio user needed to lengthen an existing L-bracket without turning its round screw holes into ovals. We used the original model to change the leg from 40 to 80 mm. Both nominal 6 mm holes and the diagonal brace retained their shapes and sizes in the reopened STL. [See where we placed the stretch region and what we measured](qa/examples/bambu-bracket.md). This was a local browser test on November 27, 2026, not a physical print or a test of the current hosted editor.

[See the spacer example and a manual Blender method](https://part-stretch-free.pages.dev/spacer). If you try the editor on your own part, please check the exported dimensions in your slicer before printing. You can [email us](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20%E2%80%94%20my%20STL%20trial&body=What%20I%20wanted%20to%20change%3A%0A%0AWhat%20needed%20to%20stay%20the%20same%3A%0A%0AWhat%20happened%2C%20including%20any%20dimensions%20I%20checked%3A%0A%0AWhere%20I%20got%20stuck%3A%0A) (part-stretch@eager-olive.primitive.email), use the editor's feedback controls, or reply to [our public request for real STL trials](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You do not need a GitHub account to email us. A few sentences about what you tried and what happened are enough; please don't attach private files or post personal details.

[Starting with a 3MF project? Export one object from Bambu Studio, OrcaSlicer or PrusaSlicer, edit it, and return it to your print project](qa/examples/3mf-to-stretched-stl.md).

[How to check overall length, hole diameter and screw spacing in your slicer after an STL edit](qa/examples/3mf-to-stretched-stl.md#check-the-length-hole-size-and-hole-spacing-in-the-slicer).

[Practice: shorten an L-shaped support from 50 mm to 45 mm, with original STL and actual reference export](qa/examples/shorten-support.md).

[Practice: lengthen a tapered part without inserting a flat section](qa/examples/stretch-a-taper.md).

[Practice: lengthen a bracket from 40 mm to 50 mm while controlling which end stays fixed](qa/examples/anchor-bracket.md).

[Practice: lengthen a 36 mm part to 48 mm while keeping its flared and bent ends unchanged](qa/examples/flared-bent.md).

[Practice: lengthen an electronics tray from 80 mm to 100 mm while preserving a cable notch and end wall thickness](qa/examples/cable-notch-tray.md).

[Practice: widen a cabinet-door hanger from an 18 mm to a 22 mm clear opening without thickening its legs](qa/examples/cabinet-door-hanger.md).

## Practice: lengthen a bracket without changing its screw holes

[Download the practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/mounting-hole-spacing.stl) (20 KB) and open it with **Choose a file** in [Part Stretch](https://part-stretch-free.pages.dev/). The original is 60 × 16 × 4 mm. It has two 6 mm round holes 40 mm apart, with centers at X = 7 and X = 47 mm.

![Same-scale views of the two edits. A band after both holes keeps the centers 40 mm apart; a band between them increases the spacing to 50 mm. The holes remain 6 mm.](qa/examples/mounting-hole-spacing.svg)

1. Confirm the original size. Choose **Choose stretch region**, select **Across (X)** and choose **Enter exact positions**. Set the start and end to 51 and 57 mm.
2. Enter 10 mm in **Change by**. Use **Drop an Anchor** and **Keep start end fixed**. The overall length should be 70 mm, with both holes unchanged and still 40 mm apart.
3. Download the edited model and check the length, hole diameter and center spacing in your slicer.
4. Reopen the original practice STL and repeat with the band from 20 to 30 mm instead. The overall length should again be 70 mm, but the holes should now be 50 mm apart.

Use these measured values to check your export:

| Stretch band | Overall dimensions (mm) | Hole diameter | Center spacing |
| --- | --- | --- | --- |
| Original | 60 × 16 × 4 | 6 mm | 40 mm |
| 51–57 mm | 70 × 16 × 4 | 6 mm | 40 mm |
| 20–30 mm | 70 × 16 × 4 | 6 mm | 50 mm |

The WebAssembly editing engine from the published editor was tested outside a browser with the exact downloadable practice STL. Both exported files were reopened and measured. Every triangle edge belonged to exactly two triangles, and all 48 points on each upper hole rim matched the original hole shape within 0.0001 mm after accounting for translation. The native engine also passed a separately generated bracket test. The full hosted browser journey and a physical print have not been verified for this exact practice file. See the [mounting-hole guide and free manual Blender alternative](https://part-stretch-free.pages.dev/resize-stl-keep-holes) for choosing a band on your own part. If both methods leave important features crossing the band, use a CAD or more selective mesh edit.

The [OpenSCAD source](qa/examples/mounting-hole-spacing.scad) generates this original model. It contains no third-party or personal data.

This repository contains browser quality-assurance source using synthetic test models only. It is not the editor source repository. Do not add private or third-party models or personal information to the test repository.
