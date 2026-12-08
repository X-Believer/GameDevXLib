---
title: "How One Chest Arrow Cut Out a Chain of Back-and-Forth Checks"
subtitle: "Adam Russell traces small changes in LEGO Horizon Adventures from editor workflows and hardware testing to player controls, and explains how to keep their scope manageable."
year: "2025"
kind: "GDC 精读"
group: "GDC 2025"
categories: ["gdc","design"]
speakers: ["Adam Russell"]
keywords: ["LEGO Horizon Adventures","Studio Gobo","marginal gains","production","editor tooling","playtesting","accessibility"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speaker","url":"https://gdcvault.com/play/1035529/Building-Big-Impact-One-Brick"},{"label":"Official GDC video · YouTube transcript panel","url":"https://www.youtube.com/watch?v=2qrzI8YCVgI"},{"label":"Adam Russell · Original slides","url":"https://media.gdcvault.com/gdc2025/Slides/Russell_Adam_Building_Big_Impact.pdf"}]
related: ["gdc-2025","design-blockout-playtest"]
---

When a level designer places a LEGO treasure chest in a scene, it is often hard to tell at a glance which way it opens—both ends look similar enough that a clasp can easily pass for a hinge, making a quick playtest the simplest way to verify its orientation. At GDC 2025, Studio Gobo lead designer Adam Russell looked back on the development of LEGO Horizon Adventures and recalled how adding a simple direction arrow to the chest asset stopped reports of backward chests altogether. He used this everyday detail to show what happens when the people dealing with minor friction have the room to fix it themselves. This article follows the official GDC video's complete English transcript from 0:00 to 29:04, including the Q&A starting at 22:43, all of which can be cross-checked in the transcript panel on the original video page. [11:52, the chest arrow](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=712s) · [GDC Vault session](https://gdcvault.com/play/1035529/Building-Big-Impact-One-Brick)



## Put the Answer Closer to the Work

Adding a direction arrow to the chest moves the check from play mode directly to the moment of placement. Ledge-grab visualization in LEGO Horizon Adventures applies that same principle to traversal. Previously, verifying whether a climbing gap worked meant loading the room and attempting the jump with the character; once the editor rendered viable grab distances directly in the viewport, designers could vary platform spacing with greater confidence and make use of a wider range of traversal animations. [14:24, ledge-grab visualization](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=864s)

Encounter validation brings a different kind of check forward before runtime. When a room layout cannot support a specific combination of enemies, the validation prompt explains why the setup was rejected, letting the designer decide whether to adjust the room geometry or change the encounter roster rather than tracing a silent failure later. What these tools save is the overhead of repeatedly reloading levels or hunting down broken states—the traversal and combat themselves still have to feel right in actual play. [13:55, encounter validation](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=835s)



## Give the Next Improvement Somewhere to Go

Alongside editor visuals, the surrounding workflow determines whether small issues get caught early. One step Russell highlighted was placing Nintendo Switch dev kits right where developers worked, making a quick hardware check easy to fit into the daily routine. Another was running shared playtests where leads from audio, level design, and other disciplines watched the same sequence together, allowing problems to reach the right owner on the spot. [09:33, hardware, playtests, and feedback trackers](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=573s)

Smaller observations that might never warrant a formal bug ticket were logged on a shared page for each biome and reviewed during weekly triage. In the Q&A, Russell noted that these resolved entries were archived, making it possible later to look up which specific fixes had been made in a given room. While tooling upgrades sometimes yield an obvious saving in seconds per action, keeping archived notes for a series of tiny level tweaks at least ties the original feedback to the revision and gives the next playtest something concrete to watch for. [23:06, tracking the changes](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1386s)



## A Useful Cue Tells the Player What They Can Do Next

Eliminating guesswork matters just as much in the signals presented to players. Different variations of a combat room may place exits in different spots, so a waypoint appearing right after battle helps players recover their bearings on the main path, while a trail of silver studs draws attention toward a secret off the critical route. Both cues coexist in the same space while serving distinct player decisions. [15:26, the exit waypoint](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=926s) · [15:45, silver studs and secrets](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=945s)

Russell's aiming-assist example reflects a similar separation between player intent and execution. Players can choose from different snap ranges so their attacks pick up valid targets, such as machine weak points, more reliably. When evaluating these tweaks in a playtest, the key is watching for the exact moment the action breaks down: if players start circling a cleared room immediately after combat, the exit signal needs to be clearer; if they visibly know which weak point to hit yet repeatedly miss it, you have a concrete reason to examine aiming parameters. Pinpointing where the breakdown actually happens keeps the scope of the fix under control. [16:23, aiming modes](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=983s)



## Test the Cost of One Change Before Extending It

During the Q&A, an audience member asked how to prevent engineers from expanding a quick fix into a full-fledged feature. Russell's rule of thumb was to let developers make an immediate local fix whenever they could, while routing larger or cross-team work back into production planning. [19:21, changes that affect other disciplines](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1161s) · [27:14, keeping a small fix small](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1634s)

You can test that threshold on a single routine check in your own project. After modifying an enemy spawn, time how long it takes to locate it, enter the room, and move into position to trigger it. Estimate how often the team repeats that verification each week, introduce one reversible change, and run through the exact same task again while tracking setup time, wrong turns, and missed cases together. A modification that shaves off only a few seconds while leaving two teams with a new set of data to maintain requires a very different calculation from a single marker in the editor.
