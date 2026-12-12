# Lengthen an L-bracket without enlarging the screw holes

[Open Part Stretch](https://part-stretch-free.pages.dev/) — a free browser editor. This example is from the Part Stretch project. The file stays on your device; no account is required.

A [Bambu Studio question](https://forum.bambulab.com/t/keeping-hole-size-the-same-when-using-the-scale-feature-bambu-studio/180882) asked how to lengthen one leg of an existing L-bracket without changing its screw holes. We tested the original unscaled bracket from the attachment in that thread on November 27, 2026. Its triangular brace also needed to keep its shape.

## Where to put the stretch region

1. Open the original, unscaled object in Bambu Studio and export it as an STL. Do not use the already stretched object in the attachment. [How to export just that object from your 3MF project](3mf-to-stretched-stl.md#export-the-one-object-you-want-to-change).
2. Open that STL in Part Stretch. Select the axis along the leg to be lengthened. The original model measured 40 × 40 × 20 mm in our test, with the leg along Y.
3. Choose a stretch region entirely in the plain upright between the tip of the diagonal brace and the nearest edge of the upper screw hole. In our imported mesh, the brace ended at Y = 0 mm, the upper hole began near Y = 6.69 mm, and we selected Y = 2 to 4 mm. Use the visible features if your export has a different origin or orientation.
4. Set the whole-model length on that axis to 80 mm. Leave both ends moving equally if you want to reproduce our test. Preview the brace and holes, then download the STL.
5. Reopen the download in your slicer and check its overall size, both hole diameters and the brace before printing. [How to measure the original and edited STL in your slicer](3mf-to-stretched-stl.md#check-the-length-hole-size-and-hole-spacing-in-the-slicer).

![Magnified Y-axis strip: the brace ends at 0 mm, the stretch band spans 2–4 mm, and the nearest edge of the upper hole is near 6.69 mm.](bambu-bracket-band.svg)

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

## Change one hole's diameter

The original question also asked about enlarging or reducing an existing hole. Part Stretch changes a band across the model; it does not independently resize a hole. Use a separate edit after changing the bracket length.

**To enlarge a straight, round through-hole for printing in Bambu Studio:**

1. Work in a copy of the print project. Import the lengthened STL if you changed the bracket length first.
2. Right-click the object and add a negative cylinder. Set its two diameter dimensions to the desired hole diameter, rotate it so its axis follows the existing hole, and center it on that hole. Make it extend beyond both faces of the bracket. Check from more than one direction that it does not cut a neighboring feature or the brace.
3. Slice and inspect the layers through the hole. The negative cylinder removes material during slicing; save the print project if that is all you need.
4. If you need an edited STL rather than just a print project, make the cylinder a normal part of the same object and use the toolbar Boolean tool's Difference operation to subtract it from the bracket. For Bambu Studio 2.9.1.70, see the [maintainer's November 2026 explanation](https://github.com/bambulab/BambuStudio/issues/12978): the right-click Boolean operation defaults to Union, and the toolbar tool lets you select the operation. Export the resulting mesh as STL, reopen it and check that only the intended hole changed. Do not assume a negative modifier alone was included in an exported STL.

**To make a hole smaller:** Removing material will not make the opening smaller. If you have the original CAD design, change the hole dimension there. Otherwise, a mesh editor such as Blender can join a solid plug that overlaps the surrounding material to fill the old hole, then subtract a smaller centered cylinder. Use [Boolean Union and Difference](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/booleans.html) on closed meshes. Inspect the result for internal or overlapping faces, check the new hole diameter and wall thickness, and export only the resulting bracket. This approach is for a simple through-hole; countersinks, threads and other shaped holes need a more specific edit.

These are documented editing methods, not additional tests of the original bracket. Check the resulting mesh and print fit before relying on the changed part.

Have another bracket or an STL with a similar problem? [Try the editor](https://part-stretch-free.pages.dev/). If you need help choosing a band, or if the file won't open or the result is wrong, we'd like to hear that too.

[Email a two-line report](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20trial%20-%20bracket&body=What%20I%20wanted%20to%20change%3A%0AWhat%20happened%20%28worked%2C%20didn%27t%20work%2C%20or%20where%20I%20got%20stuck%29%3A%0A), or [reply to the public STL trial request](https://github.com/YossiMH/part-stretch-public-qa/issues/1). No Part Stretch or GitHub account is needed to email us. Please keep your model and personal details private; no attachment is needed.
