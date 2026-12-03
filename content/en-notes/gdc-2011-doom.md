---
title: "Why did a descending staircase make the DOOM team change its renderer?"
subtitle: "Tom Hall and John Romero revisit a map that would not fit in memory, the E1M2 staircase that slowed the renderer, and the cost of a retry."
kind: "GDC 精读"
group: "GDC 2011"
year: "2011"
categories: ["gdc","design","engine"]
keywords: ["DOOM", "id Software", "E1M2", "BSP", "binary space partitioning", "level design", "software rendering", "profiling", "retry cost"]
speakers: ["Tom Hall","John Romero"]
status: "全场转录精读"
sources: [{"label": "GDC's Classic Game Postmortem recording", "url": "https://www.youtube.com/watch?v=NnkCujnYNSo"}, {"label": "GDC speaker credits", "url": "https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/"}, {"label": "GDC Vault session", "url": "https://www.gdcvault.com/play/1014627/Classic-Game-Postmortem"}, {"label": "Community archive of English machine captions", "url": "https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt"}, {"label": "id Software's Linux DOOM 1.10 renderer", "url": "https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c"}, {"label": "Epic's Unreal Engine stat commands", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine"}]
related: ["gdc-2011","design-blockout-playtest","gdc-2008-portal"]
---

Descending a staircase in an early version of DOOM's second map brought the renderer to its knees. Flattening it might have rescued the day's schedule. The team kept that ordinary shape because it produced an experience they wanted elsewhere. Tom Hall and John Romero's GDC 2011 postmortem revisits the maps, renderer and features still changing late in production. [26:44, the descending staircase](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s)

**Reading scope.** The archived English machine captions for the official recording contain 1,043 entries, from the opening at 00:04 to the thanks at 58:48. Questions begin at 52:26. The captions sometimes misrecognize names and map identifiers and do not consistently mark speaker changes. GDC credits Hall and Romero. The engine programmer they discuss, John Carmack, was not a speaker on this panel. The later published BSP source and proposed UE experiment have separate references. [GDC speaker credits](https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/) · [Full captions](https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt) · [52:26, Q&A begins](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3146s)

## Who bears the cost of guessing wrong about world size?

Hall liked levels because a difficult area eventually ends and the player knows they have accomplished something. Carmack wanted to explore a continuously connected world. Hall designed bases and tunnels for that premise. Roughly a month later, memory estimates for sprites and maps sent the project back to separate levels. The outcome matched Hall's original preference, but a month of work had been based on another assumption. [07:43, finishing a level](https://www.youtube.com/watch?v=NnkCujnYNSo&t=463s) · [08:17, a continuous world](https://www.youtube.com/watch?v=NnkCujnYNSo&t=497s) · [08:50, memory estimates](https://www.youtube.com/watch?v=NnkCujnYNSo&t=530s)

Two cheaper tests address different questions. Ask a player walking between greybox machine rooms when the task feels complete. Separately, measure resident memory using a representative slice of final-density art. Both tests could favor smaller levels. One points toward how goals and completion are communicated; the other concerns residency and unloading. A modern streaming design needs its own measurements.

## A plausible base can still be dull to navigate

Hall's early crate layouts used right angles and occlusion to reduce the amount visible at once. Office-like rooms made sense as facilities but offered little variation on the run. In E1M2, Romero experimented with changes in floor height, distance darkening and silhouettes against brighter backgrounds. A bank of computers high above the player both identifies the place and supplies a scale reference. [15:14, performance and crates](https://www.youtube.com/watch?v=NnkCujnYNSo&t=914s) · [17:00, early base layout](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1020s) · [22:26, height and light](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1346s) · [23:31, the high computers](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1411s)

For a greybox review, show the entrance for two seconds, take away the image and ask someone to sketch where they think they can go. They might remember a high hall and a route into darkness without recognizing the equipment. Conversely, a room can read perfectly as an office and still offer little reason to move. This sketch exercise is the archive's adaptation.

## A staircase gives the engine team a repeatable case

Hall and Romero recall the early renderer repeatedly recursing through sector lists on the descending stairs. Similar height changes mattered to exploration elsewhere, so removing just this staircase would pass the constraint on to every subsequent designer. They kept the problem case. Carmack investigated prior spatial-partitioning work, including Bruce Naylor's, and applied it to the engine. [26:44, the problem geometry](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s) · [27:00, keeping the staircase](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1620s) · [28:06, prior research](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1686s)

In id Software's later Linux DOOM 1.10 source, `R_RenderBSPNode` determines which side of the partition contains the viewer and recursively renders that child first. It tests the other child's bounding box and descends only if it may still be visible. Leaves lead to `R_Subsector`. A bounding box fully covered by existing horizontal occlusion can reject an entire subtree. Passing the test only means traversal must continue. The published code shows how ordering and clipping work together. It contains neither the earlier list renderer in the anecdote nor before-and-after staircase timings. [id Software's BSP traversal](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L516-L540) · [Bounding boxes and screen occlusion](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L432-L455)

## What only became visible in October?

The prerelease build already contained recognizable rooms while texture seams, lights and objects still moved. Above a mountain ridge, story-consistent black space looked empty, and small stars flickered out as sampling changed. A brighter sky replaced it. Still images can compare brightness, but the star problem takes a moving view to see. [45:44, polishing one room](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2744s) · [46:16, the sky and stars](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2776s)

The same build still showed remaining lives. In the released game the player could restart a level repeatedly or load a save made within it. Number of attempts and distance repeated per attempt are separate design decisions. In the Q&A, further level polish was still among the changes the speakers wanted. For a level learned through repeated attempts, its retry cost is part of that polish. [47:03, lives, restarting and saves](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2823s) · [55:18, polishing maps](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3318s)

## A UE greybox test for two kinds of cost

Build a two-story exhibition hall with a downstairs elevator. Fix stair geometry, route length, movement speed and field of view, and keep a repeatable starting save.

1. **Route reading.** Duplicate the map and vary only the contrast around the elevator entrance. Give each version to fresh players. Record the time to identify the elevator, wrong turns and the cues they used. Reusing the same participant would mix route memory with the benefit of lighting.
2. **Frame time.** With the selected lighting, fix resolution and quality in a Development build. Warm up, replay one camera path down the stairs, and record `Frame`, `Game`, `Draw` and `GPU` at the entrance, corner and lower floor. Hide one expensive exhibit group opposite the stairs and repeat. `stat unit` helps select a thread or GPU for further profiling; one slow frame cannot diagnose failed occlusion culling. [Epic's stat unit metrics](https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine#unit)
3. **Choose what to change.** If lighting improved navigation and frame cost concentrates where the opposite exhibits enter view, revise those exhibits first. If the comparison detects no difference, record the sample size and result. Keep two matched recordings, the measurements, and the camera start position and orientation.

For an interview, ask what players would lose if the stairs disappeared and at which viewpoints the team actually measured a cost. Those two answers turn a vague argument about level complexity into an engineering and design decision.
