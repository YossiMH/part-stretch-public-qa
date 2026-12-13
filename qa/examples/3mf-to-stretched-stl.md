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

## Edit only one of several objects in an STL

An STL can contain several disconnected meshes, such as a bracket and its matching cover. Part Stretch changes every triangle inside the band, including triangles from other meshes. Separate the object you need before opening it in the editor.

1. Open the STL in a copy of your print project. In PrusaSlicer or Bambu Studio, select the imported model and choose **Split to objects** to separate disconnected meshes. In OrcaSlicer, use **Split to parts** if the imported object contains a single part with several meshes, then **Split to objects** to make those parts independent objects. See the [Prusa guide](https://help.prusa3d.com/article/split-to-objects-parts_1751), [Bambu Studio walkthrough](https://all3dp.com/1/print-big-parts-on-small-plates-how-to-split-your-stl-in-bambu-prusa-orca-cura-slicers/) and [OrcaSlicer documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/prepare_object_set).
2. Select only the object you intend to resize. Export it as its own STL using the commands above. Open that STL in Part Stretch and confirm that the preview contains the entire intended part and none of the other objects.
3. Change its length, download it, and import the edited STL into your original project copy. Keep the other objects unchanged. Compare dimensions, positions and mating surfaces against the original assembly before removing or replacing the original object.

Splitting by disconnected meshes can also separate geometry that belongs to the same physical part, such as an inner surface defining a cavity. If the split produces unexpected fragments, do not export one fragment by itself. Keep all surfaces of the intended part together or separate the model manually in a mesh editor. A connected object will not split into two pieces with **Split to objects**; cutting a connected model is a different operation.

PrusaSlicer's **Split to objects** places the new objects on the print bed, so it can change their original relative positions. **Split to parts** keeps those positions. Keep the original project for reference and restore the placement of the edited object when necessary. These steps use the linked slicer documentation; the complete multi-object import, export and replacement sequence has not been tested here.

## Change the length

1. Open the STL with **Choose a file**. Confirm the imported dimensions against the original in your slicer. If they do not match, resolve that before changing anything.
2. Choose **Choose stretch region** and the axis along the length to change. Put the whole band in a plain section, outside the holes, braces and other features that need to retain their shape.
3. Enter the extra length or the target overall length. If two holes need to keep their original spacing, keep both on the same side of the band. If they need to move farther apart, put the band between them. If both holes also need to stay at their original positions in the STL, select **Drop an Anchor** after previewing a nonzero change and choose the side containing both holes. Without that anchor, the two holes can move together even though their spacing stays the same. Check placement again in your slicer, which may reposition an imported object.
4. Preview the result, download the STL, and reopen it in your slicer. Check the overall length, hole diameters, center spacing and any other fitted dimensions.

For a simple straight section, another free option is to cut the model twice, lengthen the middle, and join it back to the unchanged ends. [See the manual Blender method](https://part-stretch-free.pages.dev/spacer). If the protected geometry overlaps the entire available band, use a CAD or more selective mesh edit instead.

### Shorten a part without losing the fit

To fit a 250 mm part into a 240 mm opening, the length must decrease by 10 mm. The stretch band must be wider than the amount you remove, so a 10 mm-wide band will not work for this edit. Find a wider plain section before entering `-10` in **Change by**. If the holes must keep their spacing, put that entire section to one side of all the holes. If you put the band between them, the holes move closer together even if each hole keeps its original diameter. Check the matching pins, screws or other parts against the new spacing.

Try the distinction on the [two-hole practice bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes). Reopen the original 60 mm STL for each edit, choose X, and enter `-4` in **Change by**:

| Band (mm) | Expected length (mm) | Expected hole diameter (mm) | Expected center spacing (mm) |
| --- | ---: | ---: | ---: |
| 51–57 | 56 | 6 | 40 |
| 20–30 | 56 | 6 | 36 |

These are calculated expectations for the documented practice mesh and the section edit, not new measured exports. Reopen each downloaded STL in the slicer to verify the result. If no suitable band exists, try the manual cut-and-join method or a more selective mesh edit. Do not scale all the matching pins to compensate for a change in hole spacing.

For a longer practice part with the exact 250-to-240 mm change, use these synthetic files. This is a plain rail with two square 6 × 6 mm peg openings, not a copy of the shelf or its mating parts.

- [Download the original 250 mm rail](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shelf-shortening-original.stl).
- [Download the 240 mm reference with unchanged peg spacing](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shelf-shortening-fixed-spacing.stl).
- [Download the 240 mm reference with the peg openings 10 mm closer together](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/shelf-shortening-closer-spacing.stl).

Open the [free editor](https://part-stretch-free.pages.dev/) and choose the original 250 mm rail. Its size should read **250 × 20 × 4 mm**. The two openings start 140 mm apart. If the pins on the mating part are fixed, try the first edit.

1. Click **Choose stretch region** and select **Across (X)**. Then click **Enter exact positions**.
2. For fixed pins, set **End** to `225` first, then **Start** to `195`. For closer pins, reopen the original and set **Start** to `80`, then **End** to `110`.
3. Enter `-10` in **Change by**. Choose **Drop an Anchor** and then **Keep start end fixed**. The editor should show **240 × 20 × 4 mm** and a **20 mm** section length.
4. Choose **Download model**. Open the result in your slicer at 100% scale. From above, measure the width of each opening and the distance from the left edge of one opening to the left edge of the other. Both openings have the same width, so this distance equals their center spacing.

![Both edits shorten a 250 mm rail to 240 mm. The second opening stays at 175 mm when the band is beyond the openings and moves to 165 mm when the band is between them.](shelf-shortening.svg)

| X band on the original (mm) | Overall length (mm) | Peg opening (mm) | Center spacing (mm) |
| --- | ---: | --- | ---: |
| Original | 250 | 6 × 6 | 140 |
| 195–225 (after both openings) | 240 | 6 × 6 | 140 |
| 80–110 (between the openings) | 240 | 6 × 6 | 130 |

We tried both edits in the live editor. We also ran those same settings through its export code in memory and read the resulting STL coordinates separately. In both files the first opening stayed centered at X = 35 mm. The second stayed at X = 175 mm in the first file and moved to X = 165 mm in the second. Each output matched all 164 triangles of its corresponding reference STL linked above. The [OpenSCAD source](shelf-shortening.scad) defines the three shapes. We used the practice rail and did not print either result.

For your own part, find a clear span wider than the amount you need to remove. The example coordinates apply only to this rail. If you try the edit, [tell us what you measured or where you got stuck](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20rail%20edit). You can leave out the file.

### Distribute a length change across two clear sections

If a bracket has a hole or locating tab in the middle, a single large band might distort it. Split the required length change between smaller bands that avoid the feature. The edits happen one after the other.

Try it with this synthetic practice rail: [download the original STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/two-gap-rail-original.stl) (18 KB), then [open the editor](https://part-stretch-free.pages.dev/). The rail is 16 × 4 × 100 mm along X, Y and Z. Three 10 mm-wide mounting pads occupy 0–10, 45–55 and 90–100 mm along Z. Each has a 6 × 6 mm square through-hole so the dimensions are easy to check. Add 20 mm to the overall length, shared equally between the two gaps.

1. Choose Z, then use **Enter exact positions** to select the band from 20 to 30 mm. Enter 10 mm in **Change by**. Choose **Drop an Anchor** and **Keep start end fixed** so the first mounting feature stays in place.
2. Once the preview is correct, choose **Apply and edit another section**. Select Z again. The upper gap has moved by 10 mm: the original 70–80 mm band is now 80–90 mm. Select that new band, enter 10 mm in **Change by**, and keep the start end fixed again.
3. Check the preview and download the STL. Measure the three feature positions and overall length in your slicer. Each band must be clear of all protected geometry, including features on the back of the model.

| Measurement along Z (mm) | Original | After first edit | After second edit |
| --- | ---: | ---: | ---: |
| Overall length | 100 | 110 | 120 |
| First feature center | 5 | 5 | 5 |
| Middle feature center | 50 | 60 | 60 |
| Far feature center | 95 | 105 | 115 |
| First-to-middle spacing | 45 | 55 | 55 |
| Middle-to-far spacing | 45 | 45 | 55 |
| Width of each feature along Z | 10 | 10 | 10 |

For comparison, [download the calculated target STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/two-gap-rail-reference.stl) (18 KB) and open it separately in your slicer at 100% scale. Its pads and square holes have the same dimensions as the original. Both STLs were generated from the stated dimensions and checked for closed, consistently oriented triangle edges, dimensions and enclosed volume. The independently constructed target also matches the coordinate calculation for the two edits. It is not an export from Part Stretch; the exact two-edit browser path and a physical print have not been verified for this model. [The OpenSCAD model](two-gap-rail.scad) is provided if you want to make your own version. The example assumes both bands cross only geometry that can change. Choose the gaps on the **current** model after each edit, not by copying their original coordinates. Equal additions give equal increases in the two spacings; if the gaps start at different lengths and you want the same percentage change, divide the total change in proportion to their original lengths. If the middle feature must remain fixed relative to one end, use a different distribution or anchor. For a reduction, keep each band wider than the amount removed from it.

You can also cut and resize each plain section separately in a mesh editor; see the [free Blender method](https://part-stretch-free.pages.dev/spacer). Check the actual mating parts before printing.

### When the target spacings are different

You don't have to divide the overall length change equally. Suppose the first mounting feature must stay fixed and the middle and far features must match two mounting points on another part. Measure the original and desired center-to-center spacing for each adjacent pair along the stretch axis. Subtract the original spacing from the desired spacing to find the change for the band **between that pair**.

For the same 100 mm practice rail above, suppose the two original spacings are 45 mm each, but the new mounting points are 48 mm and 58 mm apart, respectively. With the first feature anchored, add 3 mm in the first gap and 13 mm in the second. After applying the first change, the original 70–80 mm second band has moved to 73–83 mm. Use those new positions for the second edit, and anchor the start again.

| Measurement along Z (mm) | Original | Desired after both edits |
| --- | ---: | ---: |
| First feature center | 5 | 5 |
| Middle feature center | 50 | 53 |
| Far feature center | 95 | 111 |
| First-to-middle spacing | 45 | 48 |
| Middle-to-far spacing | 45 | 58 |
| Overall length | 100 | 116 |

These are calculated targets, not measured exports for this particular pair of changes. The 16 mm increase is the sum of the two spacing increases. If the overall target length is different, there must also be a change outside the first-to-last feature span, or the desired dimensions are incompatible with preserving the rest of the geometry. Do not use a single uniform scale factor to force all three measurements to match.

### Stretching a band is different from extruding a cut face

For a straight section with the same cross-section throughout the band, stretching can give the same shape as inserting a length of that cross-section. On a taper, however, Part Stretch lengthens the taper itself; it doesn't insert a straight extension of one particular cross-section. On a rib, countersink or thread crossing the band, it will change that feature too. If you need a true extrusion at a particular plane, use a cut-and-extrude operation in a mesh or CAD editor.

If the job is to resize one part of a multipart 3MF project and move a separate upper part to sit against it, a slicer's object-positioning controls may be a better choice. Exporting the whole project as one STL loses its separate object identities and print settings. Instead, keep the original project, export only the part that needs a shape change, and position the edited part and the unchanged neighboring parts in the slicer. See [Return to the original print project](#return-to-the-original-print-project).

The [PrusaSlicer feature discussion](https://github.com/prusa3d/PrusaSlicer/discussions/16018) describes both kinds of work. Its [proposed native cut-and-push implementation](https://github.com/prusa3d/PrusaSlicer/pull/14937) is open and unmerged as of December 12, 2026. Part Stretch is an external STL editor, not that implementation, and these instructions do not establish whether PrusaSlicer 3.x includes an equivalent feature.

## Fit the mounting holes to an existing spacing

Use **Set hole spacing** when you know the distance between the screw centers that the part needs to fit. This changes the section length by the difference between the two measurements.

1. Measure the original hole centers in the slicer along the axis you want to change. Measure the target center spacing on the object the part will fit. Use the same units for both measurements.
2. Open the STL in Part Stretch, choose that axis and place the entire band between the two holes. Keep both complete holes, including their rims and any countersinks, outside the band. Check the back of the model too.
3. Select **Set hole spacing**. Enter the original spacing before the current section edit in **Before this edit** and the desired spacing in **Target spacing**. If you have already previewed a different change, do not enter the spacing from that preview as the original. The new measurement replaces the current section change rather than adding to it.
4. Select **Preview change**, download the edited STL and [measure the result in your slicer](#check-the-length-hole-size-and-hole-spacing-in-the-slicer). Use **Undo** if the preview changes a feature you need to preserve. If the spacing should stay the same, put the band beyond both holes instead and use **Change by**.

For example, on the [downloadable practice bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes), use X and a band from 20 to 30 mm. Enter 40 mm before the edit and 50 mm as the target. This is equivalent to adding 10 mm to the section; the expected exported overall length is 70 mm, the hole spacing is 50 mm, and each hole remains nominally 6 mm in diameter. These expected practice dimensions come from the existing digital geometry checks. The full browser flow for the spacing control was checked on a different clamp model; neither result establishes printed fit or strength.

## When the part is at an angle to the three axes

Part Stretch edits along the file's X, Y or Z direction. Orbiting the view does not rotate the STL itself. If the desired length runs diagonally across those directions, rotate a copy of the geometry first. You can do this in free Blender without scaling the part:

1. Import the original STL into an empty Blender scene. Keep the import scale at 1, turn off **Scene Unit**, and use Y Forward and Z Up. Select only the imported object.
2. In Object Mode, with the transform orientation set to Global, rotate the object until the direction you need to stretch runs along a single axis. For example, for a part whose length runs 30° counterclockwise from positive X in the XY plane, press **R**, **Z**, type `-30`, and press Enter. Record the rotation; for a more complicated angle, record every rotation in order.
3. Export the selected object to a separate STL. Use **Selection Only**, scale 1, **Scene Unit** off, Y Forward and Z Up, matching the import. Open it in Part Stretch and check its dimensions. In the example, the long direction should now be X. Choose X, put the band clear of the features you need to retain, and enter the extra length using **Change by**. A camera rotation or a change to the overall bounding box alone does not establish that the direction is correct.
4. If you need the original orientation, import the edited STL back into Blender with the same settings and reverse the recorded rotations in reverse order (in the example, **R**, **Z**, `30`, Enter). Export the selected edited object again. Check its orientation and placement against the original in your slicer; the position may have changed even if the rotation is correct.

A rigid rotation preserves distances, so no resizing is needed in Blender. The part must still have a suitable band across its full width, and features that cross that band will change. This workaround does not provide an arbitrary-plane edit inside Part Stretch. Check the actual length, thickness, hole diameters and fit before printing. These instructions use the [Blender rotation manual](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/transform/rotate.html) and [STL import/export manual](https://docs.blender.org/manual/en/5.3/files/import_export/stl.html); this complete Blender-to-editor round trip has not been run here.

<a id="check-the-edited-stl-before-printing"></a>

## Check the length, hole size and hole spacing in the slicer

Measure the original STL before making the edit, then measure the downloaded STL the same way. Import each as a new object at its original scale; do not use a measurement from an object that is still scaled in the slicer. If the slicer offers to change the units or scale on import, resolve that against the original dimensions before comparing.

- Check the three overall dimensions first. Only the chosen length should change if the part's length is along a file axis. Compare the same model orientation both times.
- To check a round through-hole, look straight at its opening and select the rim of the cylindrical bore in the measurement tool, not a wider countersink or chamfer. If the tool recognizes a circle, note its diameter (twice the radius if only the radius is shown). If it doesn't recognize the circle, compare the same pairs of opposite vertices in two perpendicular directions on the original and edited mesh. Don't mistake a single diagonal or a chord for the diameter. If you cannot reliably select matching points, use a mesh or CAD measurement tool rather than guessing.
- For two holes that must fit existing screws, select their centers, not the nearest edges of the two holes. Record the center-to-center distance and, if the direction matters, the distances along the relevant axes. If the tool only reports a distance between surfaces, it has not measured the center spacing.
- Inspect the other features that matter: a brace, locating tab, slot, thickness, or a mating face. A correct overall length is not enough if any of those changed unintentionally. Turn the model to check hidden holes and threads that may cross the band. If a brace bends or thread pitch changes, move the band or use a more selective edit.

**Where to find the measurement tool:** In Bambu Studio or OrcaSlicer, select the object in Prepare and open the Measure tool (default shortcut **U** in OrcaSlicer). In PrusaSlicer, select the object and choose the measurement tool in the left toolbar. Avoid clicking the scale-to-measurement control while checking a dimension; it may resize the whole object. Some versions or complex meshes fail to recognize circles. OrcaSlicer 2.5.2 also fixed an issue where the measurement tool could report the wrong diameter on a non-uniformly scaled object. Check the actual exported STL, not the old scaled slicer instance.

Here is what to look for on the [two-hole practice bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes):

| Measurement (mm) | Original | Band after both holes | Band between holes |
| --- | ---: | ---: | ---: |
| Overall length | 60 | 70 | 70 |
| Nominal hole diameter (each) | 6 | 6 | 6 |
| Hole center distance | 40 | 40 | 50 |

Use the same method on your own file. If the desired length is correct but a hole changes, move the entire band away from the hole and try again from the original STL. If both holes should retain their spacing, keep them on the same side of the band. If there is no clear band that preserves the necessary geometry, use a more selective edit. Slicer measurements check the digital model; print a small fit test where needed. They do not predict the exact printed dimensions or the strength of the finished part.

References: [PrusaSlicer measurement tool](https://help.prusa3d.com/article/measurement-tool_399451), [OrcaSlicer shortcuts](https://github.com/OrcaSlicer/OrcaSlicer/wiki/keyboard_shortcuts), [OrcaSlicer 2.5.2 measurement correction](https://github.com/OrcaSlicer/OrcaSlicer/wiki/release_2_5_2), [Bambu Studio measurement source](https://github.com/bambulab/BambuStudio/blob/2273faba1db5df289d62bb06884547c632bb9768/src/slic3r/GUI/Gizmos/GLGizmoMeasure.cpp). The practice numbers are from the existing digital geometry checks; this guide has not been exercised in all three slicers.

For a straight section on a Bambu Studio model, you can also stay in the slicer: [Scott Bouchard's cut-and-rejoin tutorial](https://www.youtube.com/watch?v=-QYRWXe14yA) describes cutting off both ends, resizing the middle and joining the meshes with a Boolean union. [Bambu Lab's Mesh Boolean tutorial](https://www.youtube.com/watch?v=HgwyAYLVvks) explains the union operation. Preserve the original project, check that the pieces join without gaps, and inspect the new sliced layers. These are free manual alternatives; we have not run that tutorial on your model.

## Return to the original print project

Keep a copy of the original 3MF. Import the edited STL as a separate object at 100% scale first, and compare it with the original object before removing anything.

If the original object was scaled in the slicer, the exported STL may already include that scale. For example, a 40 mm model at 150% measures 60 mm. If you export it at 60 mm and edit it to 70 mm, applying 150% again makes it 105 mm. Check the dimensions of the STL when opening it in Part Stretch and again when returning it to the slicer. The same caution applies to rotation: do not apply a rotation twice.

To retain object-specific settings, some slicers can replace an object's geometry instead of importing a new object:

- **PrusaSlicer:** use [Reload from disk](https://help.prusa3d.com/article/reload-from-disk_120427) on the original object in your project copy and select the edited STL when prompted. This can retain associated settings and modifiers, but check any retained scale and painted features.
- **Bambu Studio or OrcaSlicer:** if available for your object, try **Replace with STL** or the corresponding reload command in the context menu (in some OrcaSlicer versions, look under **More**). The command may be unavailable for assemblies or other object types. See the [Bambu community discussion](https://forum.bambulab.com/t/how-to-copy-support-settings-from-one-object-to-another/110565) and [OrcaSlicer menu notes](https://github.com/OrcaSlicer/OrcaSlicer/wiki/release_2_5_0_beta).

Compare the replaced object's dimensions with the separate 100% import. Check the placement, orientation, wall thickness and important features, and restore any material, paint, support or other object-specific settings that did not carry over. Slice again and inspect the layers before printing. Do not assume the old printer settings or supports will still fit the changed shape. These replacement commands are documented by the linked sources; we have not tested them in every slicer version.

For an example with measured numbers, see [the L-bracket edit](bambu-bracket.md) or [practice on a two-hole bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes). Those examples establish digital geometry checks, not physical print strength or fit.

If you have a real part to resize, [open Part Stretch](https://part-stretch-free.pages.dev/) and tell us what you wanted to change, what needed to stay the same, and what happened. [Email your results](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20%E2%80%94%20my%20STL%20trial&body=What%20I%20wanted%20to%20change%3A%0A%0AWhat%20needed%20to%20stay%20the%20same%3A%0A%0AWhat%20happened%2C%20including%20any%20dimensions%20I%20checked%3A%0A%0AWhere%20I%20got%20stuck%3A%0A) without signing up, or reply to [the public STL trial request](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You can keep your STL private. The slicer instructions above are based on the linked references; we have not exercised each current slicer version for this guide.
