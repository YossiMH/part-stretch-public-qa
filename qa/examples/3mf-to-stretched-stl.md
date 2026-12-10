# Stretch part of a model from a 3MF slicer project

If your bracket needs another 10 mm of length but its screw holes already fit, scaling the entire object can turn round holes into ovals. Part Stretch edits a selected band of an STL instead. This guide is from the Part Stretch project.

[Open the free editor](https://part-stretch-free.pages.dev/). No account or payment is needed. The model stays on your device.

## Export the one object you want to change

Keep the original 3MF and work with a copy. A 3MF project can contain several models, print settings, paint, materials and supports. An STL contains geometry only.

| Slicer | How to export one model |
| --- | --- |
| Bambu Studio | In Prepare, select the object (use the Objects list if needed), right-click and choose **Export as STL** or **Export as one STL**, depending on your version. [Bambu community instructions](https://forum.bambulab.com/t/export-stl-file-from-bambu-studio/190381) |
| OrcaSlicer | Select the object and right-click for the STL export command. In versions with reorganized menus, look under **More**. [OrcaSlicer menu changes](https://github.com/OrcaSlicer/OrcaSlicer/wiki/release_2_5_0_beta) |
| PrusaSlicer | Right-click the object in the 3D view and choose **Export as STL…**. [Prusa export guide](https://help.prusa3d.com/article/export_1771) |

Do not export the entire plate unless you really intend to edit all its objects. Do not rename a 3MF or export G-code as STL. If the model has a negative-volume modifier or a cut connector, check that its shape is actually present in the exported mesh; some slicer modifiers affect slicing without becoming part of that mesh.

## Change the length

1. Open the STL with **Choose a file**. Confirm the imported dimensions against the original in your slicer. If they do not match, resolve that before changing anything.
2. Choose **Choose stretch region** and the axis along the length to change. Put the whole band in a plain section, outside the holes, braces and other features that need to retain their shape.
3. Enter the extra length or the target overall length. If two holes need to keep their original spacing, keep both on the same side of the band. If they need to move farther apart, put the band between them. Use **Drop an Anchor** if one end needs to stay in place.
4. Preview the result, download the STL, and reopen it in your slicer. Check the overall length, hole diameters, center spacing and any other fitted dimensions.

For a simple straight section, another free option is to cut the model twice, lengthen the middle, and join it back to the unchanged ends. [See the manual Blender method](https://part-stretch-free.pages.dev/spacer). If the protected geometry overlaps the entire available band, use a CAD or more selective mesh edit instead.

## When the part is at an angle to the three axes

Part Stretch edits along the file's X, Y or Z direction. Orbiting the view does not rotate the STL itself. If the desired length runs diagonally across those directions, rotate a copy of the geometry first. You can do this in free Blender without scaling the part:

1. Import the original STL into an empty Blender scene. Keep the import scale at 1, turn off **Scene Unit**, and use Y Forward and Z Up. Select only the imported object.
2. In Object Mode, with the transform orientation set to Global, rotate the object until the direction you need to stretch runs along a single axis. For example, for a part whose length runs 30° counterclockwise from positive X in the XY plane, press **R**, **Z**, type `-30`, and press Enter. Record the rotation; for a more complicated angle, record every rotation in order.
3. Export the selected object to a separate STL. Use **Selection Only**, scale 1, **Scene Unit** off, Y Forward and Z Up, matching the import. Open it in Part Stretch and check its dimensions. In the example, the long direction should now be X. Choose X, put the band clear of the features you need to retain, and enter the extra length using **Change by**. A camera rotation or a change to the overall bounding box alone does not establish that the direction is correct.
4. If you need the original orientation, import the edited STL back into Blender with the same settings and reverse the recorded rotations in reverse order (in the example, **R**, **Z**, `30`, Enter). Export the selected edited object again. Check its orientation and placement against the original in your slicer; the position may have changed even if the rotation is correct.

A rigid rotation preserves distances, so no resizing is needed in Blender. The part must still have a suitable band across its full width, and features that cross that band will change. This workaround does not provide an arbitrary-plane edit inside Part Stretch. Check the actual length, thickness, hole diameters and fit before printing. These instructions use the [Blender rotation manual](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/rotate.html) and [STL import/export manual](https://docs.blender.org/manual/en/5.3/files/import_export/stl.html); this complete Blender-to-editor round trip has not been run here.

## Return to the original print project

Import the edited STL into a copy of your original 3MF project. Compare the two models before removing the old one. Check the placement, orientation, wall thickness and important features, and restore any material, paint, support or other object-specific settings that did not carry over. Slice again and inspect the layers before printing. Do not assume the old printer settings or supports will still fit the changed shape.

For an example with measured numbers, see [the L-bracket edit](bambu-bracket.md) or [practice on a two-hole bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes). Those examples establish digital geometry checks, not physical print strength or fit.

If you have a real part to resize, [try the editor and tell us what you measured](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You can keep your STL private. The slicer instructions above are based on the linked references; we have not exercised each current slicer version for this guide.
