# Make a 3D-printed box taller without stretching its retaining tabs

A card box may need to hold a deeper stack, or another deck may need a longer compartment. Scaling the whole box would also change its walls and any tabs that hold a lid in place.

This synthetic open box has two simple retaining tabs. It is a practice model, not a tested snap fit or a replica of any maker's model.

[Download the original STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/card-box-tabs-original.stl) (17 KB) · [Open Part Stretch](https://part-stretch-free.pages.dev/) · [Download the independently generated 82 × 45 × 35 mm reference](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/card-box-tabs-expected.stl)

![Cross-section through both retaining tabs, showing the horizontal and vertical bands.](card-box-tabs.svg)

## Make the box taller only

1. Open the original STL and check its X × Y × Z size: 70 × 45 × 25 mm.
2. Choose **Choose stretch region**, select **Height (Z)**, then **Enter exact positions**. Set Start to 8 and End to 16 mm. This band crosses the plain walls below the tabs and above the floor.
3. Enter 10 mm in **Change by**. Use **Drop an Anchor** and **Keep start end fixed**. The box should become 35 mm tall without changing the floor or tab dimensions.
4. Download the model and reopen it in your slicer at 100% scale. Check the new height, the 2 mm floor and walls, the tab dimensions, and the distance between tabs.

## Make the box longer and taller

Start again from the original STL.

1. Select **Across (X)** and **Enter exact positions**. Set Start to 20 and End to 50 mm. Enter 12 mm in **Change by** and keep the start end fixed. The length should become 82 mm.
2. Choose **Apply and edit another section**. Select **Height (Z)**, enter the band from 8 to 16 mm, add 10 mm and keep the lower end fixed. The box should now measure 82 × 45 × 35 mm.
3. Download the STL and check these dimensions in your slicer. Compare with the independent reference if you want a second mesh to measure.

| Measurement (mm) | Original | Taller only | Longer and taller |
| --- | ---: | ---: | ---: |
| X length | 70 | 70 | 82 |
| Y width | 45 | 45 | 45 |
| Z height | 25 | 35 | 35 |
| Floor and wall thickness | 2 | 2 | 2 |
| Each tab projection into the box | 2 | 2 | 2 |
| Each tab width along Y | 9 | 9 | 9 |
| Each tab height | 2 | 2 | 2 |
| Clear span between the inner tab faces | 62 | 62 | 74 |

## What the check established

On December 11, 2026, the original STL was opened with the native C17 geometry functions from the December 8 public release source. The exact source files were checked against their Git blob hashes before compiling. We applied the stated height-only edit and the two successive edits, wrote binary STLs and reopened the exports with an independent triangle reader. All 78 triangles in each tab-end region matched the corresponding original triangles after accounting for translation. Every edge in each reopened mesh belonged to two oppositely oriented triangles; each surface was connected. The two-edit export measured 82 × 45 × 35 mm with a solid volume of 23,688 mm³, matching the independent reference. The original, height-only and length-only volumes were 16,584, 21,024 and 18,768 mm³ respectively.

This is a native geometry check; it does not establish browser interaction, printed fit, clip flexibility, strength or clearances for your own model. The [small Python generator](card-box-tabs.py) reproduces the two provided synthetic reference files without an external package. The reference is generated directly from dimensions, not exported by Part Stretch.

## If you use Creality Print 7.3

If you still have the original STL, open that file in Part Stretch rather than the sliced G-code. Download the edited STL under a new name. In Creality Print, return to Prepare and use **Import Model** to load the edited STL. Creality's [7.3 printing guide](https://wiki.creality.com/en/k3-flagship-series/k3/print-with-creality-print) documents this import step.

Compare the new box and its original at 100% scale before slicing. For a taller box, check the lid opening, the clips and the floor. For a longer box, check the lid length and the distance between the clips as well as their dimensions. Keep the original project so you can restore its printer and material settings. An STL does not carry those settings.

If you only have a project file, first obtain a separate STL for the box; do not export G-code. We have not verified the individual-object STL export menu in Creality Print 7.3. If the original model is available, downloading its STL again avoids that step. The same geometry checks apply regardless of slicer.

## Check your actual lid

For a height-only change, keep the entire rim and any lid features outside the band. A horizontal length change moves the tabs apart even if each tab keeps its dimensions. A separate matching lid may need the same dimensional change; measure its mating geometry rather than scaling the entire lid. If a tab, hinge, latch or other feature crosses the band, it changes too. If there is no clear band, use a more selective CAD or mesh edit. The [free Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) shows another way to move sections.

Editing and downloading are free, no account is needed, and your STL stays on your device. If you try this on your own box, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1) or email part-stretch@eager-olive.primitive.email. A failed attempt is useful too; please don't send private models.
