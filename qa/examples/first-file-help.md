# When Part Stretch cannot open or edit your STL

Keep your original file. [Open Part Stretch in its own browser tab](https://part-stretch-free.pages.dev/) and work on a copy. Editing and downloading are free; guest model processing stays on your device.

## If the file won't open

| What the editor says | What to try |
| --- | --- |
| This file is not a complete ASCII or binary STL. | Open the original in your slicer or CAD program. If it opens, export the intended object as a fresh STL and try that copy. Renaming a file to .stl does not convert it. [Export an object from a 3MF project.](3mf-to-stretched-stl.md#export-the-one-object-you-want-to-change) |
| This model contains an invalid coordinate. / This file contains no model surface. | Check that the source actually contains a printable mesh, not just an empty object or a print instruction file. If your modeling program reports invalid geometry, repair a copy there and export again. |
| There is not enough browser memory for this model. | If possible, use a desktop browser. Export only the object you want to edit rather than the entire plate of objects. A simpler mesh may also help, but simplifying can change the very details you want to preserve. Check those details before proceeding. |

If a fresh export still fails, try **Try the example** on the opening page. If that works, the problem may be specific to your file. If it also fails, tell us that. You do not have to finish the example before trying your own part.

## If the edit fails

| What the editor says | What to try |
| --- | --- |
| The region end must come after its start. | Check that the end of the selected band is greater than its start along the chosen axis. |
| This whole length cannot be reached with the selected section. Choose a section that overlaps the model. | Choose a band that crosses the model where you intend to change its length. Check the requested total length and the original file units. |
| This change would flatten or reverse part of the model. | Choose a smaller shortening or a wider band clear of features you need to preserve. For example, a 20 mm band can be shortened by 5 mm to 15 mm, but shortening it by 20 mm collapses it. If the editor offers **Use the closest safe shrink**, check the actual result rather than assuming it reaches the original target. |
| A damaged triangle crosses this region. Try another region or repair the source file. | If another band can make the desired edit without touching important features, try it. Otherwise use your slicer or modeling program to inspect and repair a copy, then export a fresh STL. Part Stretch does not repair the input mesh. |
| This change would lose model detail when saved as STL. | Do not rely on this edit. Try a smaller change if that still meets your needs, or make the edit in a modeling program with more control. Verify the resulting dimensions and details before printing. |

Features entirely outside the band retain their shape and size, but their spacing can change. A hole, brace or other feature that crosses the band can change shape. If the edit requires more selective control, try [the free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes).

## If editing stops or downloading fails

If you see **Retry editing**, try it while keeping the original tab open. If the editor offers to open a new tab, follow its instructions and keep the old tab open until you have recovered the edit or reopened your original STL.

If the generated STL did not match the preview, the editor reports that nothing was downloaded. Try downloading again. Reopen any successful export in your slicer at 100% scale and [check the important dimensions](3mf-to-stretched-stl.md#check-the-length-hole-size-and-hole-spacing-in-the-slicer).

## Tell us what happened

Even if you could not open or edit your own STL, we'd like to hear from you. [Send a short email](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20problem&body=What%20I%20wanted%20to%20change%3A%0AWhat%20the%20editor%20said%20or%20did%3A%0AWhat%20I%20tried%20next%3A%0A) or [reply to our request for real STL trials](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You don't need to attach your model or tell us its filename. Please don't post private information.
