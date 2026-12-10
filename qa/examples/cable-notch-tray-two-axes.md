# Lengthen and widen an STL electronics tray in two edits

Suppose an 80 × 40 mm electronics tray needs another 20 mm of length and 10 mm of width. The existing cable still fits its 12 mm opening. Scaling the whole tray would also change the wall thickness and cable opening.

This practice uses the existing synthetic tray, with no claim of fit for any particular electronics. The goal is a 100 × 50 × 16 mm tray with the same 2 mm walls and 12 × 8 mm cable notch.

![Plan view showing the X and Y bands, before and after the two edits](cable-notch-tray-two-axes.svg)

## Try the two changes

1. [Download the original 80 × 40 mm STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cable-notch-tray-original.stl) and open it with **Choose a file** in [Part Stretch](https://part-stretch-free.pages.dev/). Check its dimensions in millimeters.
2. Choose **Choose stretch region**, **Across (X)** and **Enter exact positions**. Set Start to 30 and End to 50 mm. Enter 20 mm in **Change by**, then choose **Drop an Anchor** and **Keep start end fixed**. Wait for the 100 × 40 × 16 mm preview.
3. Choose **Apply and edit another section**. Choose **Depth (Y)** and **Enter exact positions**. Set Start to 30 and End to 34 mm. Enter 10 mm in **Change by**. Check that the lower-Y end is fixed; use **Drop an Anchor** and **Keep start end fixed** if necessary. The Y band is entirely above the cable notch in these model coordinates.
4. Wait for the preview to show 100 × 50 × 16 mm. Download the result and open it at 100% scale in your slicer. Compare the original, edited STL and independent reference before printing.

| Check in the slicer (mm) | Original | After X | After X and Y |
| --- | ---: | ---: | ---: |
| Overall X length | 80 | 100 | 100 |
| Overall Y width | 40 | 40 | 50 |
| Overall Z height | 16 | 16 | 16 |
| Interior length | 76 | 96 | 96 |
| Interior width | 36 | 36 | 46 |
| Wall and base thickness | 2 | 2 | 2 |
| Cable notch width | 12 | 12 | 12 |
| Cable notch depth | 8 | 8 | 8 |
| Notch center from low-Y outside edge | 20 | 20 | 20 |

The notch deliberately does **not** remain centered in the wider tray. Centering it would require a different edit. If keeping a connector aligned with a separate circuit board, measure from the board's mounting points, not merely from the case edge.

[Download the independent expected 100 × 50 mm STL](https://github.com/YossiMH/part-stretch-public-qa/raw/refs/heads/main/qa/examples/cable-notch-tray-two-axes-expected.stl). This reference was generated from the intended solid dimensions, not exported by the editor. Both the existing original and the new reference were parsed and checked for their dimensions, connected surfaces, consistent closed edges and solid volumes (12,704 and 17,984 mm³ respectively). The reference keeps the cutout at Y = 14–26 mm and Z = 8–16 mm. The two-edit browser journey and a physical print have **not** been checked for this example.

## On your own part

Choose each band on the shape as it exists after the previous edit. All geometry crossing that band changes; the other axes do not make it selective. If a screw post, snap fit, gasket or connector crosses either band, the feature may change too. Check whether each band also changes the spacing between features that must fit together. Use the original CAD model if you cannot find suitable bands. The [free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes) is another option.

The [single-axis tray guide](cable-notch-tray.md) also explains how to handle a separate matching lid. If you try the editor on your own STL, [tell us what happened](https://github.com/YossiMH/part-stretch-public-qa/issues/1) or email part-stretch@eager-olive.primitive.email. No model upload, account or payment is required to edit and download.
