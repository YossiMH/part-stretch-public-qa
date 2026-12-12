# Lengthen the straight middle without changing the flared or bent ends

[Download the original 36 mm practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/flared-bent-original.stl) (1.9 KB) · [Open Part Stretch](https://part-stretch-free.pages.dev/). It is a synthetic part inspired by a common Tinkercad question about making a part 48 mm long while retaining its two ends. It is not that person's original file.

![Top views at the same scale: the flared end stays fixed, the straight middle gains 12 mm, and the bent end moves right 12 mm.](flared-bent.svg)

[Download the independently generated 48 mm reference STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/flared-bent-expected.stl) (1.9 KB). You can reopen the original, your own edited export and this reference in your slicer to compare the ends and dimensions. The reference is built directly from the target polygon, not exported by Part Stretch. Different triangulation is normal.

## Edit the part

1. In [Part Stretch](https://part-stretch-free.pages.dev/), choose the downloaded STL with **Choose a file**, or drop it onto the editor. Check that the original size is 36 × 11 × 3 mm.
2. Choose **Choose stretch region**, select **Across (X)**, and choose **Enter exact positions**. Set the start to 12 mm and the end to 24 mm. The whole flare and bent end should be outside the band.
3. Enter 12 mm in **Change by**. Choose **Drop an Anchor** and **Keep start end fixed**. The length should now be 48 mm.
4. Download the model. Reopen it in your slicer and check its measurements and layers across the two band boundaries.

| Measurement | Original | Edited |
| --- | ---: | ---: |
| Overall length | 36 mm | 48 mm |
| Overall width | 11 mm | 11 mm |
| Thickness | 3 mm | 3 mm |
| Straight span within the band | 12 mm | 24 mm |
| Left end position | 0 mm | 0 mm |
| Right end position | 36 mm | 48 mm |

The released WebAssembly geometry engine was exercised directly with the exact downloadable STL, using X = 12 to 24 mm, change +12 mm, and the start end fixed. Its exported STL reopened at 48 × 11 × 3 mm. An independent triangle reader confirmed that all vertices of the flared end (X ≤ 8 mm) were unchanged, and all vertices of the bent end (original X ≥ 26 mm) moved exactly 12 mm along X without changing Y or Z. Each mesh edge belonged to two triangles; the triangle counts were 36 and 68, and the volumes were 528 and 672 mm³. The additional volume is consistent with a 4 × 3 mm straight section extended by 12 mm. This was a direct engine check, not a browser or printed-part test.

## Another free way to edit it

In Tinkercad, use two cuts through the straight middle to make a left piece, middle piece and right piece. Keep the two ends at their original size. Make the middle 12 mm longer along X, move the right piece 12 mm along X, then join the three pieces face to face and group them. Verify the resulting mesh and dimensions in your slicer. The [Blender method in the mounting-hole guide](https://part-stretch-free.pages.dev/resize-stl-keep-holes) illustrates the same two-boundary approach. Neither approach should stretch across the flare or bend.

For your own file, look for a band that crosses only material you want to stretch; a hidden feature crossing that band would change too. If the original has no suitable straight section, use a CAD or mesh editor with more selective controls. Part Stretch edits and exports STL files free without an account; guest model processing stays on your device. If you try it on your own part, tell us what worked or where you got stuck in the editor's optional feedback or [the public trial thread](https://github.com/YossiMH/part-stretch-public-qa/issues/1). Do not post private models.

The [source polygon](flared-bent.scad) describes the original synthetic shape; set `extension = 12` to generate the target. Different triangulation during STL generation is normal. No third-party geometry is redistributed.
