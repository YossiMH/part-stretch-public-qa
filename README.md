# Part Stretch — stretch one section of an STL without scaling the whole model

[Open Part Stretch](https://part-stretch-free.pages.dev/) to stretch or shorten one section of an existing STL model. Features completely outside the selected section retain their shape and size, though their spacing can change if they are on opposite sides of the section. Editing and downloading are free, and no account is required. Guest model processing stays on your device.

[![Diagram of a 36 mm part lengthened to 48 mm by stretching its straight middle, with the flared and bent ends unchanged.](qa/examples/flared-bent.svg)](qa/examples/flared-bent.md)

The diagram shows which kind of edit Part Stretch is for: the straight middle grows by 12 mm, while the shaped ends keep their dimensions. If a feature you need to preserve crosses the selected band, choose a different band or use a more selective edit.

[Browse the nine original STL practice models and their exact editing instructions](qa/examples/practice-models.md).

## Try it on your own part

1. [Open Part Stretch](https://part-stretch-free.pages.dev/) and select **Choose a file** to open a copy of your own STL. If you have a 3MF instead, [export the intended object from your slicer first](qa/examples/3mf-to-stretched-stl.md#export-the-one-object-you-want-to-change). Compare the editor's **Original size** with the dimensions you expect.
2. Select **Choose stretch region**, pick the direction you want to change, and put the band entirely in the area you want to lengthen or shorten. If the middle third along the suggested axis is clear of the features you want to preserve, use that shortcut. Enter the number of millimeters to add or subtract in **Change by**. For example, enter +12 mm to lengthen a 36 mm part to 48 mm, or −5 mm to shorten a 50 mm part to 45 mm.
3. Select **Download model**, then reopen the result in your slicer at 100% scale and [check the length, hole diameters and any distances that matter for assembly](qa/examples/3mf-to-stretched-stl.md#check-the-length-hole-size-and-hole-spacing-in-the-slicer).

For mounting holes, choose **Set hole spacing**. Enter the spacing before this section edit in **Before this edit** and the spacing you want in **Target spacing**. Measure center to center along the chosen axis. This replaces the current **Change by** amount. The editor does not detect holes, so keep one complete hole and rim on each side of the band and check the exported spacing and hole size in your slicer.

On the opening page, adjust **Spacer length**, then choose **Edit this size** to open that sample at the length you selected.

If the model's size looks wrong, open **Model size looks wrong?** and set **Original file units** to the known source units before editing. Changing the display from mm to inches only changes the displayed measurements. Downloads use millimeters.

If the file includes other objects, [separate the intended object first](qa/examples/3mf-to-stretched-stl.md#edit-only-one-of-several-objects-in-an-stl). If the length you want to change is diagonal to X, Y and Z, [rotate a copy before editing](qa/examples/3mf-to-stretched-stl.md#when-the-part-is-at-an-angle-to-the-three-axes). Orbiting the preview does not rotate the file.

### If you can't get your first file open

- If you opened Part Stretch inside another app, [open the editor in its own browser tab](https://part-stretch-free.pages.dev/) on the computer where you keep your STL. Try **Choose a file** or drag one STL onto the opening page. Keep the original file.
- If your file is a 3MF, OBJ, ZIP or sliced print file, first obtain the original geometry and export an STL. [See the steps for a 3MF project](qa/examples/3mf-to-stretched-stl.md#export-the-one-object-you-want-to-change). Renaming the file to `.stl` will not convert it.
- If an STL fails to load, try opening the same file in your slicer. If it opens there, export the intended object as a new STL and try that copy. If the editor still fails, try **Try the example** on the opening page to see whether the problem also affects the built-in model. The example is only a diagnostic; you do not need to complete it before working on your own part.

[Find the editor's error message and what to try next](qa/examples/first-file-help.md).

If you're still stuck, [email a short description](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20file%20opening%20problem&body=What%20kind%20of%20file%20I%20tried%20to%20open%3A%0AWhat%20happened%20or%20what%20the%20error%20said%3A%0ADid%20the%20built-in%20example%20open%20%28if%20tried%29%3A%0A) or [reply here](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You can omit the model and filename. A failed attempt to open your own STL is useful feedback too.

Everything crossing the band changes, even if it belongs to another part of the model. You can also use [the free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) if you need more control.

We would like to hear what happens with real parts, including failed edits. [Send a two-line report](mailto:part-stretch@eager-olive.primitive.email?subject=My%20Part%20Stretch%20trial&body=I%20tried%20my%20own%20STL%20%28what%20I%20wanted%20to%20change%29%3A%0AWhat%20happened%20%28worked%2C%20didn%27t%20work%2C%20or%20where%20I%20got%20stuck%29%3A%0A) or [reply to our request for real STL trials](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You can report an attempt even if you could not import or download the file. Email does not require a Part Stretch or GitHub account, and you do not need to attach your model.

Running a 3D printing club or makerspace? [Share the short invitation with your group](qa/examples/bring-your-own-stl-workshop.md#invitation-to-share-with-members), [try one part during an open studio](qa/examples/bring-your-own-stl-workshop.md#try-one-part-during-an-open-studio), or [use the full 30-minute bring-your-own-STL activity](qa/examples/bring-your-own-stl-workshop.md#run-the-activity).

**A test of the live editor (December 8, 2026):** We opened a Prusa Mendel belt clamp from disk, chose the middle third along X, added 4 mm and downloaded the STL. The overall length grew from 28 to 32 mm, and the distance between mounting-hole centers grew from 18 to 22 mm. At three heights through the reopened STL, the full contours of both holes matched the original contours after translating the holes 2 mm in opposite directions. We checked digital geometry in Chrome; we have not printed this modification or tested its strength.

**A real example:** A Bambu Studio user needed to lengthen an existing L-bracket without turning its round screw holes into ovals. We used the original model to change the leg from 40 to 80 mm. Both nominal 6 mm holes and the diagonal brace retained their shapes and sizes in the reopened STL. [See where we placed the stretch region and what we measured](qa/examples/bambu-bracket.md). This was a local browser test on November 27, 2026, not a physical print or a test of the current hosted editor.

[See the spacer example and a manual Blender method](https://part-stretch-free.pages.dev/spacer). If you try the editor on your own part, please check the exported dimensions in your slicer before printing. You can [email us](mailto:part-stretch@eager-olive.primitive.email?subject=Part%20Stretch%20%E2%80%94%20my%20STL%20trial&body=What%20I%20wanted%20to%20change%3A%0A%0AWhat%20needed%20to%20stay%20the%20same%3A%0A%0AWhat%20happened%2C%20including%20any%20dimensions%20I%20checked%3A%0A%0AWhere%20I%20got%20stuck%3A%0A) (part-stretch@eager-olive.primitive.email), use the editor's feedback controls, or reply to [our public request for real STL trials](https://github.com/YossiMH/part-stretch-public-qa/issues/1). You do not need a GitHub account to email us. A few sentences about what you tried and what happened are enough; please don't attach private files or post personal details.

[Return the edited STL to your original 3MF print project](qa/examples/3mf-to-stretched-stl.md#return-to-the-original-print-project).

[Practice: shorten an L-shaped support from 50 mm to 45 mm, with original STL and actual reference export](qa/examples/shorten-support.md).

[Practice: lengthen a tapered part without inserting a flat section](qa/examples/stretch-a-taper.md).

[Practice: lengthen a bracket from 40 mm to 50 mm while controlling which end stays fixed](qa/examples/anchor-bracket.md).

[Practice: lengthen a 36 mm part to 48 mm while keeping its flared and bent ends unchanged](qa/examples/flared-bent.md).

[Practice: lengthen an electronics tray from 80 mm to 100 mm while preserving a cable notch and end wall thickness](qa/examples/cable-notch-tray.md).

[Practice: lengthen and widen that tray in two edits, with an independent 100 × 50 mm reference](qa/examples/cable-notch-tray-two-axes.md).

[Practice: widen a cabinet-door hanger from an 18 mm to a 22 mm clear opening without thickening its legs](qa/examples/cabinet-door-hanger.md).

[Practice: make a card box taller or longer while preserving its retaining tabs](qa/examples/card-box-tabs.md).

[Practice: lengthen two posts by 10 mm without changing their holes or base](qa/examples/two-post-mount.md).

[Practice: shorten a 250 mm rail to 240 mm while retaining the original peg-hole spacing, or move the openings closer together](qa/examples/3mf-to-stretched-stl.md#shorten-a-part-without-losing-the-fit).

[Practice: add 20 mm across two gaps while keeping three mounting pads and their holes unchanged](qa/examples/3mf-to-stretched-stl.md#distribute-a-length-change-across-two-clear-sections).

## Practice: lengthen a bracket without changing its screw holes

[Download the practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/mounting-hole-spacing.stl) (20 KB) and open it with **Choose a file** in [Part Stretch](https://part-stretch-free.pages.dev/). The original is 60 × 16 × 4 mm. It has two 6 mm round holes 40 mm apart, with centers at X = 7 and X = 47 mm.

![Same-scale views of the two edits. A band after both holes keeps the centers 40 mm apart; a band between them increases the spacing to 50 mm. The holes remain 6 mm.](qa/examples/mounting-hole-spacing.svg)

1. Confirm the original size. Choose **Choose stretch region**, select **Across (X)** and choose **Enter exact positions**. Set the start and end to 51 and 57 mm.
2. Enter 10 mm in **Change by**. Use **Drop an Anchor** and **Keep start end fixed**. The overall length should be 70 mm, with both holes unchanged and still 40 mm apart.
3. Download the edited model and check the length, hole diameter and center spacing in your slicer.
4. Reopen the original practice STL and repeat with the band from 20 to 30 mm instead. The overall length should again be 70 mm, but the holes should now be 50 mm apart.

Use these measured values to check your export:

| Stretch band | Overall dimensions (mm) | Hole diameter | Center spacing |
| --- | --- | --- | --- |
| Original | 60 × 16 × 4 | 6 mm | 40 mm |
| 51–57 mm | 70 × 16 × 4 | 6 mm | 40 mm |
| 20–30 mm | 70 × 16 × 4 | 6 mm | 50 mm |

The WebAssembly editing engine from the published editor was tested outside a browser with the exact downloadable practice STL. Both exported files were reopened and measured. Every triangle edge belonged to exactly two triangles, and all 48 points on each upper hole rim matched the original hole shape within 0.0001 mm after accounting for translation. The native engine also passed a separately generated bracket test. The full hosted browser journey and a physical print have not been verified for this exact practice file. See the [mounting-hole guide and free manual Blender alternative](https://part-stretch-free.pages.dev/resize-stl-keep-holes) for choosing a band on your own part. If both methods leave important features crossing the band, use a CAD or more selective mesh edit.

The [OpenSCAD source](qa/examples/mounting-hole-spacing.scad) generates this original model. It contains no third-party or personal data.

This repository contains browser quality-assurance source using synthetic test models only. It is not the editor source repository. Do not add private or third-party models or personal information to the test repository.
