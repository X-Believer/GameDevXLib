---
title: "What should a level blockout prove before the art pass begins?"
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

## Is the corner blocking the exit a layout issue or a camera issue?

It is assumed that players should first see the elevator on the upper level when entering the courtyard, and then find their own way up. The design drawings can illustrate the connection between the two, but they cannot explain what players will see at the moment they pass through the door frame. During playtests, it is necessary to include the actual height of the characters, the camera angle, and the movement speed. The value of a white box lies in the fact that it is inexpensive to modify an entire wall, allowing for verification and observation while these conditions are still easily changeable. [The Level Design Book，Blockout](https://book.leveldesignbook.com/process/blockout)

The original chapter breaks down the issues into three components: volume, scale, pathfinding, and playtest. Volume affects whether central objects will block visibility; scale determines the relationship between doorways, drops, and the player's body; pathfinding focuses on how players navigate the path; playtest provides evidence of the first three aspects through actual testing. The elements listed in the book, such as blocks, brush bodies, modules, terrain sculpting, and splines, can all be used in construction. When choosing tools, it's important to consider the cost of each iteration: if the design is still testing elevator positions, having a placeholder that can be moved directly within the level is sufficient. [Methods and workflows for building the original chapter](https://book.leveldesignbook.com/process/blockout)

## Conduct a reviewable playtest with two versions of the courtyard

Copy the same greybox map in UE. Version A raises the central partition above the player's line of sight; Version B only lowers the end of the partition, allowing players to briefly see the elevator before turning. Keep the walking speed, lighting, collisions, spawn points, and traversable paths consistent. First, walk through the map with characters to ensure there are no hidden changes to the conditions such as rubbing against walls, camera collision compression, or navigation obstacles.

| remember something | How to explain |
| --- | --- |
| The approximate location and orientation of the elevator for the first time | If neither version can be seen, it is necessary to check the view frustum and occlusion first. It is currently impossible to determine the pathfinding. |
| Which channel was chosen for the first time, and whether a return was made | If the target is seen but the vehicle continues to enter the wrong path, it is necessary to check the relationship between the route entrance and the target. |
| Upon arrival, players are asked to draw the route they just took. | By comparing the represented connections with the actual connections, it is possible to distinguish between remembering the path and simply happening to take the correct route. |

These are the experimental designs provided by this archive. When targeting new players, distribute two versions to different individuals; if only one person can be used, record their known answers in the second round. If more people immediately notice the elevator upon seeing it, and no one can state where the stairs are, it indicates that Version B has improved the "seeing the target" feature. The readability of the path still requires another test.

## Which issues require a different prototype?

The chapter closes with Firewatch and a limit of grayboxing: when narrative pacing depends on dialogue and landscape, walking through bare geometry once tells you little about the final experience. Untitled Goose Game poses a different problem. A designer can build a connected route, but imagination alone is a poor test of whether an English village feels convincing. The author argues for choosing prototype materials to suit the specific question under investigation. [Chapter Against Blockouts? Source of the Case](https://book.leveldesignbook.com/process/blockout)

Returning to the courtyard, if the player did not enter the elevator because they had not yet finished listening to a character dialogue, cutting the partition again does not verify this explanation. It is possible to fix the B version of the geometry, add dialogue that will be played as the player approaches the target, and then observe the stop position. This discovery belongs to narrative pacing; during evaluation, record it separately from the path data from the previous round.
