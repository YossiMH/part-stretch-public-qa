# Lengthen a tapered STL without adding a flat section

A tapered part can need more length without changing either end. Inserting a constant cross-section through a single plane adds a straight portion. Stretching a whole region distributes the extra length across the existing slope.

[Download the practice STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/taper-original.stl) (684 bytes). It is an original, closed square frustum: 40 mm long, 20 × 20 mm at the large end and 10 × 10 mm at the small end.

![Schematic top views at the same scale: original taper, longer taper with a gentler slope through the selected band, and a cut-plane insertion with a flat middle.](taper-edit.svg)

## Try it

1. Open [Part Stretch](https://part-stretch-free.pages.dev/) and choose the downloaded STL. Confirm the dimensions are 40 × 20 × 20 mm.
2. Choose the stretch region, select Across (X), then enter exact start and end positions of 10 and 30 mm.
3. Enter 10 mm in Change by. Use Drop an Anchor and Keep start end fixed.
4. Download the edited STL. Reopen it to check the 50 × 20 × 20 mm overall size. In your slicer or mesh editor, check both square ends and the slope.

The selected 20 mm band becomes 30 mm long. Its cross-sections retain their original widths at their new positions; the smaller end section moves 10 mm without changing shape.

| Position from the large end | Cross-section width after editing |
| --- | ---: |
| 0 mm | 20 mm |
| 10 mm | 17.5 mm |
| 25 mm | 15 mm |
| 40 mm | 12.5 mm |
| 50 mm | 10 mm |

An automated operator opened this exact original STL in the hosted editor on November 8, 2026 using Chrome on Linux, made the edit, downloaded the 44-triangle result and reopened it. The recorded overall dimensions and widths at 10, 40 and 50 mm matched the expected values within 0.01 mm. The other table values follow from the original linear geometry. The practice file is unchanged from that check; the current hosted browser journey and a physical print have not been retested for it.

## When to choose another method

For a straight part with a constant cross-section, cutting and extending a section can produce the same exterior shape. [This Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) is free. [ScottiCAD's documented Stretch tool](https://scotticad.com/corner/stretch/) is another free option for Windows and Linux; it inserts material at a plane or removes a section. We have not tested ScottiCAD on this file. In the bottom diagram, inserting 10 mm at the midpoint is a geometric illustration of that operation, not a screenshot or a measured ScottiCAD result.

If you need a feature inside the band to remain unchanged, choose a different band or a more selective CAD edit. Check the resulting fit and wall dimensions before printing.

If you try a similar edit on your own STL, [tell us what worked or where it failed](https://github.com/YossiMH/part-stretch-public-qa/issues/1). Editing and downloading in Part Stretch are free, without an account, and guest model processing stays on your device. Please do not share private files or personal details in the public thread.
