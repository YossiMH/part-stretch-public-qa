# Lengthen two posts without changing their holes or base

If a mount has two posts that need to be taller, keep the flat base and both complete holes out of the stretch band. This guide is from the Part Stretch project. It uses a synthetic part, not a copy of anyone's phone mount.

[Download the original practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/two-post-mount-original.stl) and [open the free editor](https://part-stretch-free.pages.dev/). No account is needed, and the file stays on your device.

![Side view of the original 28 mm mount and calculated 38 mm target. A horizontal band crosses both straight posts above the base and below the holes.](two-post-mount.svg)

1. Choose the STL and confirm its original dimensions: 60 × 4 × 28 mm (X, Y, Z). The base is 4 mm high; the centers of both nominal 6 mm holes are 22 mm above the bottom.
2. Choose **Choose stretch region**, select Z, and use **Enter exact positions** to put the band from 6 to 14 mm. It crosses both straight posts but neither the base nor the holes.
3. Enter 10 mm in **Change by**. Choose **Drop an Anchor**, then **Keep start end fixed** to keep the bottom of the base in place.
4. Check the preview, download the edited STL, and open it in your slicer at 100% scale. Compare it with the [calculated 38 mm reference STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/two-post-mount-expected.stl).

| Measurement (mm) | Original | Calculated target |
| --- | ---: | ---: |
| Overall X × Y × Z | 60 × 4 × 28 | 60 × 4 × 38 |
| Base height | 4 | 4 |
| Each post width | 12 | 12 |
| Each hole, across opposite vertices | 6 | 6 |
| Horizontal hole center spacing | 38 | 38 |
| Hole center height above base bottom | 22 | 32 |

The holes are modeled with 16 straight edges around a 6 mm diameter, so the dimensions across flats are slightly smaller than 6 mm. Both files were generated independently from the stated dimensions by [two-post-mount.mjs](two-post-mount.mjs). The generator checked triangle edges, orientation, volume, bounding dimensions and the complete hole contours; the two files contain 356 triangles each and differ in volume by 960 mm³. The target is a calculated reference, not a Part Stretch export. The exact editor session and physical print have not been tested.

On your own mount, turn the preview to check the back as well. The band stretches everything it crosses. If the posts have no shared plain span between the base and the holes, use a selective mesh or CAD edit rather than stretching through a hole.

A free manual alternative in Blender is to make two cuts through both straight posts, separate the portions, resize the middle along Z and move the top portions by the added length, then join the geometry without gaps. See the [worked manual method](https://part-stretch-free.pages.dev/spacer). Check the sliced layers where you joined them. Changing the post length may also affect strength or leverage; check the design and fit before printing.

If you try your own mount, [tell us the change you wanted and what your slicer measured or where you got stuck](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20post%20edit). You don't need to print it or send the file.
