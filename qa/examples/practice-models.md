# Free STL practice models: resizing functional parts

These are original synthetic models made by the Part Stretch project for learning how to edit an STL without scaling the whole object. They are small geometry examples, not certified parts, load-tested brackets or fitted replacement components. No third-party files are included.

[Open the free browser editor](https://part-stretch-free.pages.dev/) (no account required). **Already have a part you want to change? Open your own STL instead.** You don't need to try a practice file first. The editor stretches or shortens everything inside a selected band; features entirely outside it retain their size and shape, but may move.

## Choose a model by the change you want to make

All downloads below are the **original** STL, before the edit. The individual guides give exact band positions, show the intended result, and say whether their comparisons were measured from an editor export or independently generated references.

| Model | Original X × Y × Z | What to change and what to check | Original file | Instructions |
| --- | --- | --- | --- | --- |
| Mounting-hole bracket | 60 × 16 × 4 mm | Lengthen to 70 mm; keep the holes 40 mm apart or move them to 50 mm apart. Both should remain 6 mm. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/mounting-hole-spacing.stl) | [Guide](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes) |
| Cabinet-door hanger | 26 × 18 × 38 mm | Widen the opening from 18 to 22 mm; keep each leg 4 mm thick. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cabinet-door-hanger-original.stl) | [Guide](cabinet-door-hanger.md) |
| Electronics tray | 80 × 40 × 16 mm | Lengthen to 100 mm; retain the 12 × 8 mm cable notch and 2 mm end wall. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cable-notch-tray-original.stl) | [Guide](cable-notch-tray.md) |
| Card box with retaining tabs | 70 × 45 × 25 mm | Lengthen to 82 mm and increase height to 35 mm; retain the tabs and floor thickness. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/card-box-tabs-original.stl) | [Guide](card-box-tabs.md) |
| Two-post mount | 60 × 4 × 28 mm | Make both posts 10 mm taller; retain the base, hole contours and 38 mm horizontal hole spacing. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/two-post-mount-original.stl) | [Guide](two-post-mount.md) |
| L-shaped bracket | 40 × 8 × 40 mm | Lengthen the leg to 50 mm; choose which end remains fixed. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/anchor-bracket-original.stl) | [Guide](anchor-bracket.md) |
| L-shaped support | 8 × 50 × 50 mm | Shorten the horizontal leg to 45 mm; retain the 5 mm upright thickness. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shorten-support-original.stl) | [Guide](shorten-support.md) |
| Flared and bent part | 36 × 11 × 3 mm | Lengthen the middle to 48 mm; retain both shaped ends. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/flared-bent-original.stl) | [Guide](flared-bent.md) |
| Square tapered part | 40 × 20 × 20 mm | Lengthen to 50 mm; retain the two different-sized square end faces. | [STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/taper-original.stl) | [Guide](stretch-a-taper.md) |

## Try it, then try your own part

1. Open an original file with **Choose a file**. Confirm the dimensions before changing anything. If you have a 3MF instead of an STL, [export only the part you want to edit](3mf-to-stretched-stl.md#export-the-one-object-you-want-to-change).
2. Choose the stretch region and enter the specified change. Use the guide to place the entire band clear of any features you need to preserve, and turn the preview to check the other side.
3. Download the STL and reopen it in your slicer at 100% scale. Check the overall length, affected surfaces, mating dimensions and layer previews. These files and numerical targets do not establish print strength or fit in a real assembly.
4. Try a part of your own. If it needs a more selective edit, the [free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) may be a better fit.

If you try your own STL, we'd like to know what change you needed and what happened, even if the editor could not open or edit the file. [Email a two-line report](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20own%20STL%20trial&body=What%20I%20wanted%20to%20change%20in%20my%20own%20STL%3A%0AWhat%20happened%20or%20where%20I%20got%20stuck%3A%0A) or [reply to the public feedback request](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You do not need to print anything, share the model, or create an account.
