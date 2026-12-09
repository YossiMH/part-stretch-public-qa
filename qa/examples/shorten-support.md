# Shorten one leg of an L-shaped support without resizing the upright

You have an existing support that is 50 mm long, but you need it to be 45 mm long. Scaling the whole model along that direction would also make the upright thinner. [Part Stretch](https://part-stretch-free.pages.dev/) lets you shorten only the plain section of the horizontal leg. It runs in the browser, with free STL editing and downloading and no account. Your STL stays on your device.

## Try it with these two small STL files

- [Download the original support (1,084 bytes)](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shorten-support-original.stl).
- [Download a reference export (2,684 bytes)](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shorten-support-reference.stl). This is the actual file downloaded during the November 27 local browser test, not a separately modeled replacement.

The original has an 8 mm wide, 8 mm thick horizontal leg and a 5 mm thick upright. The height is 50 mm. The reference export is 5 mm shorter along the horizontal leg, with the upright unchanged in shape and size.

1. Open the original in [Part Stretch](https://part-stretch-free.pages.dev/) with **Choose a file**. Confirm the initial dimensions are 8 × 50 × 50 mm (X × Y × Z).
2. Choose **Choose stretch region**, select the Y axis, then **Enter exact positions**. Set the start to −25 mm and the end to −10 mm. The STL has negative Y coordinates; the minus signs matter.
3. Enter −5 mm in **Change by**. Leave both ends moving equally (the default). The whole support should now be 8 × 45 × 50 mm. The 15 mm selected band should become 10 mm.
4. Download your edited STL. Open both the original and the reference export in your slicer to check that the upright remains 5 mm thick and the support is still 50 mm tall. Then check your own downloaded file. It need not contain exactly the same triangles as the reference.

| Measurement | Original | Reference export |
| --- | ---: | ---: |
| X width | 8 mm | 8 mm |
| Y length | 50 mm | 45 mm |
| Z height | 50 mm | 50 mm |
| Upright thickness along Y | 5 mm | 5 mm |
| Horizontal leg thickness along Z | 8 mm | 8 mm |
| Y coordinate range | −35 to 15 mm | −32.5 to 12.5 mm |

With centered movement, each end moves 2.5 mm toward the other. If the upright must stay in the same position relative to another part, use **Drop an Anchor** and choose the end you want to keep fixed. An anchor changes where the model moves, not how much it shortens.

## What was actually checked

In the November 27 local Chromium test, the editor previewed this exact original at −25 to −10 mm and −5 mm change. The tester then moved the region handles, undid and redid changes, downloaded at a final region of approximately −21 to −8 mm, and reopened the resulting STL. The reported dimensions after reopening were 8 × 45 × 50 mm. Both regions are wholly inside the same straight portion of the horizontal leg. Your exact positions in step 2 may produce different subdivision triangles even though the exterior shape should match the reference.

On December 9, both archived STL files were read and measured independently: 20 and 52 triangles respectively, finite coordinates, no degenerate triangles, and two incident triangles on every undirected edge when coordinates were compared to 0.0001 mm. The upright's four top corners retained their relative positions and moved together by −2.5 mm along Y. These checks do not establish printability, material strength, or current hosted browser behavior.

The model is a synthetic test shape, not a third-party or customer file.

## Try your own part

Place the region entirely clear of features you want to keep. Everything that crosses the region changes, including any other leg or hole in that band. Make sure the shortened band still has positive length. Check your final dimensions in the slicer before printing. If your part has no plain section suitable for this edit, use a more selective CAD or mesh edit; the [free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) is another option for appropriate parts.

If you try your own STL, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1) or use the editor's feedback controls. A sentence about what changed and whether it worked is enough. Please do not post private models or identifying details.
