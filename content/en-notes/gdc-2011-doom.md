---
title: "Why a Descending Staircase Led the DOOM Team to Change the Renderer"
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

In an early version of DOOM's second map (E1M2), walking down a flight of stairs caused frame rates to drop noticeably. Flattening those steps might have kept that day's build moving toward the next room, yet the team left the geometry in place. In a GDC 2011 postmortem, Tom Hall and John Romero explained why they held onto problem spots like this one and reviewed earlier builds to see which ideas changed or fell away before release. [26:44, the descending staircase](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s)

This archive reading is based on the archived English machine captions for the official talk recording—1,043 entries in total, running from the 00:04 opening to the 58:48 thanks, with audience Q&A starting at 52:26. Because the captions come from a community archive, speaker turns are not marked, and names or map numbers occasionally suffer from recognition errors. Speaker identities follow event records, and engine programmer John Carmack—discussed during the talk—was not on stage. Timestamps point to places in the video, while the BSP source notes and Unreal Engine (UE) exercise have separate references. [GDC speaker credits](https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/) · [Full captions](https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt) · [52:26, Q&A begins](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3146s)

<span id="who-bears-the-cost-of-guessing-wrong-about-world-size" aria-hidden="true"></span>
## World Scale and Level Splits: Who Pays for a Wrong Guess?

Hall favored separate levels for a practical reason: even a tough stretch has an end, letting players recognize that they have finished something. Carmack wanted to explore a single continuously connected world, so Hall built bases and tunnels around that assumption. About a month later, memory estimates for sprites and map data pushed the team back toward separate levels. The final structure matched Hall's initial preference, but he was far from pleased because a month of work had gone into another premise. [07:43, finishing a level](https://www.youtube.com/watch?v=NnkCujnYNSo&t=463s) · [08:17, a continuous world](https://www.youtube.com/watch?v=NnkCujnYNSo&t=497s) · [08:50, memory estimates](https://www.youtube.com/watch?v=NnkCujnYNSo&t=530s)

For a project of your own, that debate translates into two cheaper checks. One tests completion: have playtesters walk between greybox machine rooms and note when a task feels finished. The other tests scale: measure resident memory with an art slice close to target density. Both tests could point toward smaller levels for different reasons—one tied to goal framing and completion cues, the other to residency, loading, and unloading. The talk addressed the memory budget of that implementation; modern streaming setups require their own measurements.

<span id="a-plausible-base-can-still-be-dull-to-navigate" aria-hidden="true"></span>
## Layout and Sightlines: Why Early Bases Felt Flat to Traverse

Hall's early crate layouts relied on right angles and occlusion to limit how much geometry appeared at once, and office-style rooms and corridors made logical sense for facilities, yet both speakers noted when revisiting prototypes that moving through them lacked variety. Romero tried a different scale in E1M2, pairing floor-height shifts and distance darkening with brighter backdrops that cast foreground objects into silhouette. A row of computers high above the player both grounded the setting as a facility and gave a clear vertical scale reference. [15:14, performance and crates](https://www.youtube.com/watch?v=NnkCujnYNSo&t=914s) · [17:00, early base layout](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1020s) · [22:26, height and light](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1346s) · [23:31, the high computers](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1411s)

In a greybox review, those observations can become a repeatable check: show the entrance view for two seconds, hide it, and ask a reviewer to sketch where they think they can go. Even if they do not identify a piece of equipment, sketching a tall hall and a path toward darkness shows the space communicated navigation cues; conversely, a room can read clearly as an office and still give little reason to move forward. That sketch check is adapted here from the case study.

<span id="a-staircase-gives-the-engine-team-a-repeatable-case" aria-hidden="true"></span>
## Descending Stairs and the Renderer: Turning a Bottleneck into a General Fix

According to Hall and Romero, the E1M2 staircase caused early rendering code to recurse repeatedly while traversing sector lists, slowing the game down. The example matters precisely because it was ordinary: height changes had just proved useful for exploration elsewhere, so similar layouts were likely to recur in later maps. Fixing only that staircase would save immediate effort while passing the constraint on to every future level designer. The team kept the case, and Carmack studied prior spatial-partitioning work—including Bruce Naylor's—before applying it to the engine, with Naylor specifically named during the talk. [26:44, the problem geometry](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s) · [27:00, keeping the staircase](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1620s) · [28:06, prior research](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1686s)

In id Software's later Linux DOOM 1.10 source release, `R_RenderBSPNode` checks which side of the partition line holds the viewer and recurses down that side first, then tests the other child's bounding box and descends only if it may still be visible, reaching `R_Subsector` at leaves. That "may" is essential: a bounding box wholly inside existing horizontal occlusion can skip an entire subtree, whereas passing the test only means traversal continues. The published code shows how traversal order and clipping work together, though it does not preserve the earlier list-based renderer described on stage or provide before-and-after frame times for the stairs. [id Software's BSP traversal](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L516-L540) · [Bounding boxes and screen occlusion](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L432-L455)

<span id="what-only-became-visible-in-october" aria-hidden="true"></span>
## October Prerelease Notes: What Surfaces Late in Production?

By October, the prerelease build already had recognizable rooms, even as texture seams, lights, and object placements were still shifting. The sky illustrates the tradeoff: pitch-black space above a mountain ridge fit the fiction, yet looked overly empty in-engine while tiny stars flickered out under sampling changes, leading to a brighter sky in the final game. Comparing two still screenshots shows brightness differences, whereas the star flickering only shows up when the camera moves. [45:44, polishing one room](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2744s) · [46:16, the sky and stars](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2776s)

That same prerelease build still displayed remaining lives, whereas the released game let players restart a level without a life limit or reload saves made inside the level. How many attempts a challenge allows and how far players replay on each retry are separate design levers. When asked in Q&A what else they wanted to refine, further level polish remained on the list; for levels learned through repeated attempts, retry distance is part of that polish. [47:03, lives, restarting and saves](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2823s) · [55:18, polishing maps](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3318s)

<span id="a-ue-greybox-test-for-two-kinds-of-cost" aria-hidden="true"></span>
## UE Comparison Exercise: Measuring Two Costs for a Kept Viewpoint

Build a two-story exhibition hall where players enter and head downstairs to find an elevator. Lock down stair geometry, route length, movement speed, and camera field of view in greybox, and keep a repeatable save for repeated runs.

1. Test wayfinding. Duplicate the map and change only contrast around the downstairs elevator entrance. Have first-time testers for each version start from the same entry, recording time to identify the elevator, wrong turns, and stated cues; having the same person play both versions back-to-back mixes route memory into lighting gains.
2. Test frame time. Keep the chosen lighting, match resolution and quality in a Development build, warm up, and move one camera along the same downward path while recording `Frame`, `Game`, `Draw`, and `GPU` at the entrance, corner, and lower floor. Hide a high-cost exhibit group opposite the stairs and repeat. `stat unit` helps pick which thread or GPU stage to inspect next, and a single slow frame does not prove occlusion culling failed. [Epic's stat unit metrics](https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine#unit)
3. Decide from the measurements. If lighting improves navigation and frame cost concentrates where opposite exhibits enter view, fix those exhibits first and re-measure while keeping the stairs' spatial cues. If comparisons show no difference, log "no difference detected" along with sample size. Save two matched recordings, the measurement table, and starting coordinates and orientation for colleagues to reproduce.

In an interview, asking "What player experience disappears if we cut these stairs, and what evidence supports that?" keeps the discussion grounded if you can state both what players read in the space and what runtime cost appeared at specific viewpoints.
