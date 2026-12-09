# Lengthen a bracket while keeping either end in place

When you lengthen a bracket, you may need one end to remain at its original position relative to another part. In [Part Stretch](https://part-stretch-free.pages.dev/), choose the region that can change and then choose which end to hold fixed. Editing and downloading are free without an account; the STL stays on your device.

## Try the two files

- [Original 40 mm bracket (1,084 bytes)](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/anchor-bracket-original.stl)
- [Actual centered 50 mm reference export (2,684 bytes)](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/anchor-bracket-reference.stl)

This is an original synthetic L-shaped test model. The horizontal leg is 40 mm long, 8 mm wide and 5 mm thick; the upright is 40 mm high and 5 mm thick along X.

1. Open the original STL in the editor using **Choose a file**. Confirm its size is 40 × 8 × 40 mm.
2. Choose **Choose stretch region**, select **Across (X)** and choose **Enter exact positions**. Set the region start to 8 mm and the end to 20 mm. Both boundaries are in the straight leg, away from the upright.
3. Enter 10 mm in **Change by**. The whole model should be 50 × 8 × 40 mm.
4. Leave both ends moving equally for the centered result. Try **Drop an Anchor** and **Keep start end fixed** to hold the free end, then **Keep far end fixed** to hold the upright. Use **Move both ends equally** to return to the centered result. Download whichever result you need.
5. Open the export in your slicer and verify the length and the upright thickness before printing.

All three anchor choices should produce the same exterior dimensions. They differ in where the coordinates end up:

| Choice | X range (mm) | Upright X range (mm) | Whole length |
| --- | --- | --- | --- |
| Original | 0 to 40 | 35 to 40 | 40 mm |
| Both ends move equally | −5 to 45 | 40 to 45 | 50 mm |
| Keep start end fixed | 0 to 50 | 45 to 50 | 50 mm |
| Keep far end fixed | −10 to 40 | 35 to 40 | 50 mm |

The centered reference file above was downloaded and reopened in a November 27 local Chromium run, after dragging the region to approximately 12–22 mm. The other anchor rows describe the expected coordinate positions for this edit; they are not separately downloaded files. Some slicers center or reposition imported objects automatically, so placement on a print bed may not reflect the coordinates stored in the STL. Use the same coordinate system if you need to check placement relative to another part.

## What was checked

The local browser run exercised the three anchor choices, region-handle dragging, undo, redo, download and reopening. The recorded preview size stayed 50 × 8 × 40 mm and the reopened download had that size. One resource request returned 404; the run recorded no page errors or crashes. On December 9 the archived original and centered export were independently parsed: 20 and 52 triangles, zero degenerate triangles, exactly two incident triangles on every edge after rounding coordinates to 0.0001 mm, and respective volumes of 3,000 and 3,400 mm³. All four upper corners of the upright translated by +5 mm along X without changing their relative positions. These results do not establish the current hosted browser journey or the strength of a physical print.

## Try your own part

Place the region entirely away from the features that must retain their shape. Any other geometry crossing the same region will change too. If the region must cross a feature that needs to stay unchanged, use a more selective mesh or CAD edit, such as the [manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes).

If you use your own STL, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1) or use the editor's feedback controls. Please don't share private files or personal details in the public thread.
