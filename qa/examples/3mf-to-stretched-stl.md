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

## Check the length, hole size and hole spacing in the slicer

Measure the original STL before making the edit, then measure the downloaded STL the same way. Import each as a new object at its original scale; do not use a measurement from an object that is still scaled in the slicer. If the slicer offers to change the units or scale on import, resolve that against the original dimensions before comparing.

- Check the three overall dimensions first. Only the chosen length should change if the part's length is along a file axis. Compare the same model orientation both times.
- To check a round through-hole, look straight at its opening and select the rim of the cylindrical bore in the measurement tool, not a wider countersink or chamfer. If the tool recognizes a circle, note its diameter (twice the radius if only the radius is shown). If it doesn't recognize the circle, compare the same pairs of opposite vertices in two perpendicular directions on the original and edited mesh. Don't mistake a single diagonal or a chord for the diameter. If you cannot reliably select matching points, use a mesh or CAD measurement tool rather than guessing.
- For two holes that must fit existing screws, select their centers, not the nearest edges of the two holes. Record the center-to-center distance and, if the direction matters, the distances along the relevant axes. If the tool only reports a distance between surfaces, it has not measured the center spacing.
- Inspect the other features that matter: a brace, locating tab, slot, thickness, or a mating face. A correct overall length is not enough if any of those changed unintentionally.

**Where to find the measurement tool:** In Bambu Studio or OrcaSlicer, select the object in Prepare and open the Measure tool (default shortcut **U** in OrcaSlicer). In PrusaSlicer, select the object and choose the measurement tool in the left toolbar. Avoid clicking the scale-to-measurement control while checking a dimension; it may resize the whole object. Some versions or complex meshes fail to recognize circles. OrcaSlicer 2.5.2 also fixed an issue where the measurement tool could report the wrong diameter on a non-uniformly scaled object. Check the actual exported STL, not the old scaled slicer instance.

Here is what to look for on the [two-hole practice bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes):

| Measurement (mm) | Original | Band after both holes | Band between holes |
| --- | ---: | ---: | ---: |
| Overall length | 60 | 70 | 70 |
| Nominal hole diameter (each) | 6 | 6 | 6 |
| Hole center distance | 40 | 40 | 50 |

Use the same method on your own file. If the desired length is correct but a hole changes, move the entire band away from the hole and try again from the original STL. If both holes should retain their spacing, keep them on the same side of the band. If there is no clear band that preserves the necessary geometry, use a more selective edit. Slicer measurements check the digital model; print a small fit test where needed. They do not predict the exact printed dimensions or the strength of the finished part.

References: [PrusaSlicer measurement tool](https://help.prusa3d.com/article/measurement-tool_399451), [OrcaSlicer shortcuts](https://github.com/OrcaSlicer/OrcaSlicer/wiki/keyboard_shortcuts), [OrcaSlicer 2.5.2 measurement correction](https://github.com/OrcaSlicer/OrcaSlicer/wiki/release_2_5_2), [Bambu Studio measurement source](https://github.com/bambulab/BambuStudio/blob/2273faba1db5df289d62bb06884547c632bb9768/src/slic3r/GUI/Gizmos/GLGizmoMeasure.cpp). The practice numbers are from the existing digital geometry checks; this guide has not been exercised in all three slicers.

## Check the edited STL before printing

Keep the original STL and open the download separately. Check more than the overall size: a part can have the correct length and still be too wide at a screw hole.

- In Bambu Studio, select the model in Prepare and open **Measure** from the toolbar (it may be in the second row). In PrusaSlicer, use the measurement tool on the left toolbar. [Prusa's measurement guide](https://help.prusa3d.com/article/measurement-tool_399451) describes its detection of points, edges, circles and planes.
- Check the length between the same two end surfaces on both meshes. Check the width and height across the screw hole or slot separately. If the circular rim is recognized, use its center to check the distance between holes. If it is not recognized, use identifiable matching points and compare the same geometry on both meshes. Do not measure a hole along an oblique camera view as if that were its diameter.
- Check a mating tab or boss in the same way. Its dimensions should agree with the original if it was entirely outside the band. Its distance from a feature on the other side of the band can change.
- Check whether a protected feature extends through the band, even if its visible front face looks clear. A change in thread pitch, a bent brace or a distorted hidden hole is a reason to undo and move the band or to use a more selective edit.

For a straight section on a Bambu Studio model, you can also stay in the slicer: [Scott Bouchard's cut-and-rejoin tutorial](https://www.youtube.com/watch?v=-QYRWXe14yA) describes cutting off both ends, resizing the middle and joining the meshes with a Boolean union. [Bambu Lab's Mesh Boolean tutorial](https://www.youtube.com/watch?v=HgwyAYLVvks) explains the union operation. Preserve the original project, check that the pieces join without gaps, and inspect the new sliced layers. These are free manual alternatives; we have not run that tutorial on your model.

## Return to the original print project

Keep a copy of the original 3MF. Import the edited STL as a separate object at 100% scale first, and compare it with the original object before removing anything.

If the original object was scaled in the slicer, the exported STL may already include that scale. For example, a 40 mm model at 150% measures 60 mm. If you export it at 60 mm and edit it to 70 mm, applying 150% again makes it 105 mm. Check the dimensions of the STL when opening it in Part Stretch and again when returning it to the slicer. The same caution applies to rotation: do not apply a rotation twice.

To retain object-specific settings, some slicers can replace an object's geometry instead of importing a new object:

- **PrusaSlicer:** use [Reload from disk](https://help.prusa3d.com/article/reload-from-disk_120427) on the original object in your project copy and select the edited STL when prompted. This can retain associated settings and modifiers, but check any retained scale and painted features.
- **Bambu Studio or OrcaSlicer:** if available for your object, try **Replace with STL** or the corresponding reload command in the context menu (in some OrcaSlicer versions, look under **More**). The command may be unavailable for assemblies or other object types. See the [Bambu community discussion](https://forum.bambulab.com/t/how-to-copy-support-settings-from-one-object-to-another/110565) and [OrcaSlicer menu notes](https://github.com/OrcaSlicer/OrcaSlicer/wiki/release_2_5_0_beta).

Compare the replaced object's dimensions with the separate 100% import. Check the placement, orientation, wall thickness and important features, and restore any material, paint, support or other object-specific settings that did not carry over. Slice again and inspect the layers before printing. Do not assume the old printer settings or supports will still fit the changed shape. These replacement commands are documented by the linked sources; we have not tested them in every slicer version.

For an example with measured numbers, see [the L-bracket edit](bambu-bracket.md) or [practice on a two-hole bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes). Those examples establish digital geometry checks, not physical print strength or fit.

If you have a real part to resize, [try the editor and tell us what you measured](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You can keep your STL private. The slicer instructions above are based on the linked references; we have not exercised each current slicer version for this guide.
