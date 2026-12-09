# Lengthen an L-bracket without enlarging the screw holes

[Open Part Stretch](https://part-stretch-free.pages.dev/) — a free browser editor. This example is from the Part Stretch project. The file stays on your device; no account is required.

A [Bambu Studio question](https://forum.bambulab.com/t/keeping-hole-size-the-same-when-using-the-scale-feature-bambu-studio/180882) asked how to lengthen one leg of an existing L-bracket without changing its screw holes. We tested the original unscaled bracket from the attachment in that thread on November 27, 2026. Its triangular brace also needed to keep its shape.

## Where to put the stretch region

1. Open the original, unscaled object in Bambu Studio and export it as an STL. Do not use the already stretched object in the attachment.
2. Open that STL in Part Stretch. Select the axis along the leg to be lengthened. The original model measured 40 × 40 × 20 mm in our test, with the leg along Y.
3. Choose a stretch region entirely in the plain upright between the tip of the diagonal brace and the nearest edge of the upper screw hole. In our imported mesh, the brace ended at Y = 0 mm, the upper hole began near Y = 6.69 mm, and we selected Y = 2 to 4 mm. Use the visible features if your export has a different origin or orientation.
4. Set the whole-model length on that axis to 80 mm. Leave both ends moving equally if you want to reproduce our test. Preview the brace and holes, then download the STL.
5. Reopen the download in your slicer and check its overall size, both hole diameters and the brace before printing.

## What the saved STL measured

| Feature | Original | After the edit |
| --- | --- | --- |
| XYZ dimensions | 40 × 40 × 20 mm | 40 × 80 × 20 mm |
| Screw holes | Nominal 6 mm | Original surfaces unchanged |
| Diagonal brace | About 17 × 17 × 5 mm | Original surfaces unchanged |

In the local browser test, the two holes and brace moved with their respective ends. All 288 unique ring vertices and 288 cylindrical surface triangles of each hole matched the original after translation; all six vertices and four exposed triangles of the brace matched too. The exported file was reopened and measured. Each mesh edge had two incident triangles before and after the edit.

We also tried a band crossing the brace. That bent its diagonal edge, even though both holes kept their dimensions. This is why the band belongs in the plain section rather than across a feature you want to preserve.

These are digital geometry checks on the original mesh using the November 27 editor build, not a physical print or a test of the current hosted editor. They do not establish fit or strength. The original attachment and our derived files are not redistributed here.

If you want to do this without Part Stretch, the original forum thread describes cutting the model, lengthening a plain section, and joining the pieces. The [mounting-hole guide](https://part-stretch-free.pages.dev/resize-stl-keep-holes) also describes a free manual Blender method.

Have another bracket or an STL with a similar problem? [Try the editor](https://part-stretch-free.pages.dev/) and [tell us what you measured](https://github.com/YossiMH/part-stretch-public-qa/issues/1). Please do not attach private models or personal information to the public issue.
