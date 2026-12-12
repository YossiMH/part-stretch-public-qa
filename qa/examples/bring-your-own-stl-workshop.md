# Bring your own STL: lengthen a part without resizing its features

A free 30-minute activity for a 3D printing club or makerspace, from the Part Stretch project. Participants bring an existing STL that needs a different length but has holes, tabs or other features they want to retain. Everyone works on their own device; no account, fee or physical print is required.

## Try one part during an open studio

If someone already has an STL and knows the size they need, they can try the editor during an open studio without waiting for a scheduled class. Allow about five minutes for a simple, ready-to-edit part and more time if it needs preparation.

1. Ask the maker what needs to change and what must keep its dimensions. Record the original and target lengths. A spacer or holder with a clear section is a good choice; skip safety-critical parts.
2. [Open the free editor](https://part-stretch-free.pages.dev/), choose the maker's STL, and select **Choose stretch region**. Choose the direction of the length change and put the entire band clear of protected features. Enter the difference in **Change by**. If the original size looks wrong, [check the original file units](../../README.md#try-it-on-your-own-part) before editing. If the source is a 3MF, export the intended object using the preparation steps below.
3. Download the result and open it in the slicer at 100% scale. Check the overall length and at least one dimension that must remain unchanged. If a hole, clip or thread intersects the band, try moving the band; if there is no clear band, use a more selective CAD or mesh edit instead.
4. If the maker wants to report the result, point them to [the four feedback questions below](#optional-feedback). Failed attempts are welcome. They can respond privately without attaching their model, and they do not need to sign up.

If the part needs to fit screws a specific distance apart, [use **Set hole spacing**](3mf-to-stretched-stl.md#fit-the-mounting-holes-to-an-existing-spacing) with one complete hole on each side of the band. Check the hole diameters and center spacing in the slicer.

For a manual alternative or a part that needs more preparation, use the [free Blender instructions](https://part-stretch-free.pages.dev/spacer) or the full activity below. Checking digital dimensions does not establish printed fit or strength.

## Before the session

[Share or print the participant invitation card](workshop-invite.svg). Its QR code points directly to the free editor; attendees can also type the printed address on a computer.

### Invitation to share with members

If your group has an announcements channel or mailing list, you can copy this invitation into it:

> The Part Stretch project is looking for people who need to lengthen or shorten an existing STL without changing the size of features like screw holes. If you have a part you already need to modify, would you try it? Open https://part-stretch-free.pages.dev/ and put the whole stretch band in a section that doesn't contain the features you want to preserve. Anything crossing the band changes too. You can also do this manually in Blender: https://part-stretch-free.pages.dev/resize-stl-keep-holes. Editing and downloading are free, no account is needed, and the file stays on your device. Check the downloaded dimensions in your slicer before printing. A short report of what you tried and what happened (even if it didn't work) would help: part-stretch@eager-olive.primitive.email. No file attachment needed.

If the band would cross a feature that needs to stay the same, the tool may not be suitable. The project also provides a [free manual Blender method](https://part-stretch-free.pages.dev/resize-stl-keep-holes).

Ask each participant to bring a copy of an STL they already need to change, along with the target dimension and one or two dimensions that must stay the same. A spacer, enclosure, non-load-bearing bracket or simple holder with a plain section is a good candidate. Avoid safety-critical parts. If someone only has a 3MF print project, [export the intended object as a separate STL first](3mf-to-stretched-stl.md).

Have a slicer with a measurement tool available. Keep the original file unmodified. If a participant has no suitable part, they can use the practice STL below, but that is a demonstration rather than a trial on their own model.

## Run the activity

| Time | What to do |
| --- | --- |
| 0–5 min | Show the [two-hole practice bracket](../../README.md#practice-lengthen-a-bracket-without-changing-its-screw-holes). It starts at 60 mm with two nominal 6 mm holes 40 mm apart. A 10 mm edit after both holes leaves that spacing at 40 mm; the same edit between them changes it to 50 mm. |
| 5–10 min | Each participant opens their original part in their slicer, records its current length, and measures the features they need to preserve. Identify a band that is clear of those features. |
| 10–20 min | [Open Part Stretch](https://part-stretch-free.pages.dev/), choose **Choose a file**, then **Choose stretch region**. Pick X, Y or Z along the desired length. Put the whole band in the selected section and enter the difference in **Change by**. Use **Drop an Anchor** if one end must stay fixed. Download the edited STL. |
| 20–25 min | Reopen the downloaded STL as a new object at 100% scale. Compare the same dimensions with the original. Check holes, mating faces, threads, wall thickness and spacing as appropriate. |
| 25–30 min | Discuss which models worked and which did not. If a protected feature crosses every possible band, try a more selective mesh edit or use the original CAD model. |

The band changes everything it crosses, even if a second object is in the file. Features on opposite sides can move relative to each other. The [measurement guide](3mf-to-stretched-stl.md#check-the-length-hole-size-and-hole-spacing-in-the-slicer) explains how to check those differences. For a free manual alternative, use [the Blender steps](https://part-stretch-free.pages.dev/spacer). Both approaches require checking the edited geometry before printing; neither establishes printed fit or strength.

## Optional feedback

Participants who tried their own STL can each send a short report, even if the edit failed. No model, filename, screenshots, contact list or account is needed. Please do not collect other people's personal information or submit practice-model results as own-file trials. Feedback and anonymous usage counts are optional and do not affect access to the editor.

If you're short on time, [send a two-line report](mailto:part-stretch@eager-olive.primitive.email?subject=My%20Part%20Stretch%20trial&body=I%20tried%20my%20own%20STL%20%28what%20I%20wanted%20to%20change%29%3A%0AWhat%20happened%20%28worked%2C%20didn%27t%20work%2C%20or%20where%20I%20got%20stuck%29%3A%0A). If you measured the result, please include those measurements. The longer questions below are optional.

Copy these questions:

- What did you want to change? What were the original and target dimensions?
- What features and dimensions needed to stay the same?
- Did you open your own STL and attempt the edit? Did you get a downloadable result?
- What dimensions did you measure in the exported STL, or where did you get stuck?

[Open an email with the questions already filled in](mailto:part-stretch@eager-olive.primitive.email?subject=My%20Part%20Stretch%20trial&body=What%20I%20wanted%20to%20change%3A%0A%0AOriginal%20length%20%28mm%29%3A%0ATarget%20length%20%28mm%29%3A%0AExported%20length%20%28mm%29%2C%20if%20available%3A%0A%0AFeature%20that%20needed%20to%20stay%20the%20same%20and%20its%20original%20%2F%20exported%20measurement%3A%0A%0ADid%20I%20open%20my%20own%20STL%20and%20attempt%20the%20edit%3F%0ADid%20I%20get%20a%20downloadable%20result%3F%0AWhere%20did%20I%20get%20stuck%2C%20if%20anywhere%3F%0A) (part-stretch@eager-olive.primitive.email), or [leave a reply on the public trial thread](https://github.com/YossiMH/part-stretch-public-qa/issues/1). Share only details you are comfortable sharing. An organizer can share this page with the group; participants can respond individually if they wish.

The session outline has not been run with a makerspace group. The practice bracket's expected measurements come from digital geometry checks documented in the linked example.
