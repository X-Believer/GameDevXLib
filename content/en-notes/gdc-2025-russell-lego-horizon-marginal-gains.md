---
title: "How much work can an arrow on a treasure chest save?"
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

A level designer places a LEGO treasure chest. Both ends look similar enough that a clasp could pass for a hinge, so the easiest way to check how the chest opens is to play the room. At GDC 2025, Studio Gobo lead designer Adam Russell described adding a direction arrow to the asset and seeing reports of backward chests stop. In his account of *LEGO Horizon Adventures*, that is a small but revealing example of what happens when people can fix the friction they encounter every day. This article follows the official video's complete English transcript from 0:00 to 29:04, including the Q&A from 22:43. The original YouTube page has the transcript panel. [11:52, the chest arrow](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=712s) · [GDC Vault session](https://gdcvault.com/play/1035529/Building-Big-Impact-One-Brick)

## Put the answer closer to the work

The chest arrow answers the question as soon as a designer places the asset. Ledge-grab visualization applies that idea to movement. Previously, verifying a gap meant loading the room and attempting the jump. Once the editor showed viable grab distances, designers could vary the spacing with more confidence and make use of more traversal animations. Encounter validation brings a different answer forward. Some rooms cannot support particular enemy combinations, so the checker explains why a setup was rejected. A designer can decide whether to change the layout or the encounter instead of tracing a silent failure. These tools shorten the path to an answer. The movement itself still needs to feel right in play. [13:55, encounter validation](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=835s) · [14:24, ledge-grab visualization](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=864s)

## Give the next improvement somewhere to go

Putting Switch consoles where developers worked made a quick hardware check easier to fit into the day. In shared playtests, leads from different disciplines saw the same sequence and could discuss its problems together. Smaller observations that might never have become bug reports went into a shared page for each biome, with weekly triage. Russell explained in the Q&A that the archived records could show which problems had been addressed in a room. Tooling changes sometimes yield a clear time saving. For several tiny changes to a room, the records at least connect the feedback to the revision and give the next playtest something concrete to watch for. [09:33, hardware, playtests, and feedback trackers](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=573s) · [23:06, tracking the changes](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1386s)

## A useful cue tells the player what they can do next

Different versions of a combat room can have exits in different places. A waypoint helps the player recover their bearings after battle, while a trail of silver studs draws attention toward a secret off the main route. Those signals serve different decisions in the same space. Russell's aiming example makes a similar distinction between player goals and execution. Players can choose different snap ranges so attacks can pick up valid targets such as machine weak points more easily. In a playtest, watch for the moment the action breaks down. Circling a cleared room suggests the exit needs a clearer signal. Repeatedly missing a weak point the player can identify gives you a reason to investigate aiming. The right observation keeps the change focused. [15:26, the exit waypoint](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=926s) · [15:45, silver studs and secrets](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=945s) · [16:23, aiming modes](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=983s)

## Test the cost of one change before extending it

An audience member asked how to keep engineers from turning a small fix into a whole feature. Russell's rule of thumb was to let developers make an immediate local fix when they could, and bring larger or cross-team work into production planning. Try applying that to one routine check. After changing an enemy spawn, time how long it takes to find it, enter the room, and get into position to trigger it. Estimate how often the team repeats the check, make one reversible change, and run the same task again. Track setup time, wrong turns, and missed cases together. A change that saves seconds and gives two teams new data to maintain needs a different calculation from a single editor marker. [19:21, changes that affect other disciplines](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1161s) · [27:14, keeping a small fix small](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1634s)
