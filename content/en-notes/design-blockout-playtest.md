---
title: "What Should a Blockout Level Verify Before Committing to Art Production?"
subtitle: "Read the Blockout chapter of The Level Design Book thoroughly. Use two versions of transition areas and one unmarked walkway to test whether the route is understandable."
kind: "文章精读"
group: "关卡设计"
categories: ["design", "authors"]
sourceAuthors: ["The Level Design Book"]
status: "原文精读"
keywords: "graybox, whitebox, blockmesh, blockout, massing, scale, metrics, pathfinding, wayfinding, playtesting, spatial legibility"
related: ["england-the-door-problem", "gdc-2014-camera-mistakes", "gdc-2013-mark-of-the-ninja"]
sources: [{"label": "The Level Design Book · Blockout · Sources of Chapters and Cases", "url": "https://book.leveldesignbook.com/process/blockout"}]
---

<span id="is-the-corner-blocking-the-exit-a-layout-issue-or-a-camera-issue" aria-hidden="true"></span>

## Stepping Through the Courtyard Doorway

Picture a common development slice: a player pushes open a door into a courtyard, and the level designer wants them to first spot the lift upstairs before figuring out their own route to the upper floor. A two-dimensional floor plan can clearly map how the entrance connects to the upstairs destination, yet the moment a character crosses that doorframe, only an in-engine run using the game's actual character height, camera placement, and movement speed can reveal whether the central partition hides the lift. While the space is still in pure blockout form, discovering a line-of-sight obstruction is cheap to fix—you simply shift a wall and test the sightline again. [The Level Design Book，Blockout](https://book.leveldesignbook.com/process/blockout)

To structure this early verification, the original chapter breaks spatial validation down into four aspects: volume, scale, pathfinding, and playtest. Volume governs whether large central masses block critical lines of sight; scale defines the physical relationship between doorways, vertical drops, and the player's body; pathfinding examines how players read spatial cues to navigate a route; and playtesting supplies the behavioral evidence needed to verify the first three elements. When building these greyboxes, the blockout tools listed in the book—basic blocks, brush bodies, modular pieces, terrain sculpting, and splines—can all contribute. Choosing between them comes down to the cost of each iteration: if the team is still experimenting with where the elevator belongs, a simple placeholder that can be moved directly inside the level is more than enough. [Methods and workflows for building the original chapter](https://book.leveldesignbook.com/process/blockout)

<span id="conduct-a-reviewable-playtest-with-two-versions-of-the-courtyard" aria-hidden="true"></span>

## Running a Reviewable A/B Playtest in the Courtyard

To turn sightline assumptions into reviewable evidence, this archive outlines a controlled two-version greybox playtest inside Unreal Engine (UE). Start by duplicating the exact same greybox map in UE: in Version A, raise the central partition above the player's line of sight; in Version B, lower only the far end of that partition so players catch a brief glimpse of the upstairs elevator just before turning the corner. Across both maps, keep walking speed, lighting, collision boundaries, spawn points, and traversable paths strictly identical. Before bringing in external testers, walk through both versions yourself with the player character to confirm that wall rubbing, unexpected camera collision compression, or navigation obstacles have not silently altered the test conditions.

When recruiting fresh players, assign Version A and Version B to separate participants whenever possible; if testing constraints force you to use the same person twice, explicitly log in the second run that they already know the answer. During each session, track the following observations and diagnostic interpretations:

| remember something | How to explain |
| --- | --- |
| The approximate location and orientation of the elevator for the first time | If neither version can be seen, it is necessary to check the view frustum and occlusion first. It is currently impossible to determine the pathfinding. |
| Which channel was chosen for the first time, and whether a return was made | If the target is seen but the vehicle continues to enter the wrong path, it is necessary to check the relationship between the route entrance and the target. |
| Upon arrival, players are asked to draw the route they just took. | By comparing the represented connections with the actual connections, it is possible to distinguish between remembering the path and simply happening to take the correct route. |


If the playtest data shows that Version B leads more participants to spot the elevator immediately upon entering, yet no one can state where the stairs are located, the test has done its job. It confirms that trimming the partition improved "seeing the target," while proving that path readability still requires a separate iteration before the environment is ready for full art production.

<span id="which-issues-require-a-different-prototype" aria-hidden="true"></span>

## Recognizing Blockout Limits: Choosing the Right Prototype Material

Bare geometry cannot answer every design question. Toward the end of the chapter, the author points to *Firewatch* to illustrate a clear boundary of grayboxing: when narrative pacing relies heavily on spoken dialogue working in tandem with surrounding landscapes, walking through untextured blocks once tells you very little about how the final experience will feel. *Untitled Goose Game* presents a different kind of limitation—a designer can easily block out a connected village layout, yet imagination alone is a poor test of whether an English village actually feels convincing. Based on these cases, the author argues for selecting prototype materials that match the specific question under investigation. [Chapter Against Blockouts? Source of the Case](https://book.leveldesignbook.com/process/blockout)

Applying that rule back to our courtyard test immediately sharpens what to do next. Suppose players reach the elevator doors in Version B but hesitate to step inside because they are waiting for a character dialogue line to finish playing; cutting the partition down even further will not test that hypothesis. Instead, lock down Version B's geometry, integrate the actual dialogue that triggers as the player approaches the target, and observe where testers come to a stop. What you uncover in that pass belongs to narrative pacing, so keep those notes separate from the earlier pathfinding metrics during design reviews.
