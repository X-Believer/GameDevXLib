---
title: "Reading Anticipation Before the Blind Walk: Deconstructing Control Boundaries in Emergency Protocol"
subtitle: A speed control added after the jam helps separate a correct plan from the ability to execute it on time.
kind: Jam 作品分析
group: GMTK 2020
categories:
- jams
- design
year: '2020'
sourceAuthors:
- Haru
- Tyrix
keywords: robot, puzzle, control range, speed, post-jam iteration
status: 榜单与作者说明对读
sources:
- label: Emergency Protocol · creator’s game page
  url: https://haruzter.itch.io/emergency-protocol
- label: GMTK 2020 · official category results
  url: https://itch.io/jam/gmtk-2020/results
---

In Emergency Protocol, a top-down robot puzzle game created by Haru and Tyrix, your objective is to guide a robot safely to its target. The core challenge revolves around the boundaries of the control zone: while the robot remains inside this area, you can actively input directional commands, but once it crosses the border, you temporarily lose the ability to make direct corrections. As the creators' notes clarify, the directional inputs recorded while operating inside the control zone will automatically loop and replay once the robot exits, continuing this cycle until it re-enters a control zone. Because you cannot manually steer the robot outside the boundary, you must use that active input window to anticipate the path ahead and plan the unguided stretch in advance. [Creators’ game page](https://haruzter.itch.io/emergency-protocol)

<span id="plan-for-the-part-you-cannot-control" aria-hidden="true"></span>

## Positioning and Orientation Before Losing Control

To examine this mechanic clearly, we can frame it through a dedicated training scenario that isolates how players make decisions. Within this setup, the player must establish the right position and facing direction while still inside the controllable zone, then observe whether that preparation carries the robot through the subsequent unguided segment. Asking players to predict the final landing spot right before control cuts off reveals their actual grasp of the rules far more reliably than simply asking if they understand how the game works.

Once you are familiar with the training scenarios inside the control zone, it is essential to accurately understand how this recording and looping playback shapes your strategy. When analyzing a route, you should not treat the out-of-zone movement as something that can always be resolved simply by holding down a single direction—though it is equally important not to assume the opposite, as there is no blanket rule stating that a single-input solution is impossible across every level. Instead, your focus should be on how you arrange the full sequence of inputs inside the control zone and manage the robot's exact departure state as it crosses the line. Since that recorded sequence governs its subsequent loop, solving these puzzles requires coordinating your entire intra-zone maneuver rather than merely picking a final facing direction right before exit.

<span id="keep-the-jam-build-and-the-subsequent-revision-distinct" aria-hidden="true"></span>

## Separating the Jam Entry from Post-Jam Revisions

Tracing the evolution of the game requires drawing a clear line between its release versions. On the GMTK Game Jam 2020 leaderboard, the original jam entry placed in the top tier for Top Marks and ranked 33rd Overall—two distinct metrics that reflect how that specific build stood during the event without inviting speculation on why the judges scored it that way. [Category results](https://itch.io/jam/gmtk-2020/results)

Nearly two weeks of additional development after the jam produced a post-jam version. This later update introduced six new levels, modified existing content, added the ability to adjust or pause movement speed, and implemented progress saving. Because speed control and pausing arrived in this later revision, they must be treated strictly as post-jam additions rather than features retrofitted into accounts of the original competition build. [Creators’ game page](https://haruzter.itch.io/emergency-protocol)

<span id="what-changed-when-the-robot-slowed-down" aria-hidden="true"></span>

## A Proposed Test for Rules Versus Timing

When players watch their robot veer off course in the unguided phase, it is easy to confuse a misunderstanding of the rules with a slip in execution. To separate these two issues, we can outline a diagnostic playtest that has yet to be run with live participants. Using the exact same map and starting point across two runs, the first trial asks the player to play at normal speed and write down their expected endpoint just before losing control, while the second trial keeps everything identical except for lowering the movement speed.

Comparing these two runs helps sort identical failures into distinct design leads rather than pointing to a single guaranteed cause. If a player consistently predicts the correct endpoint yet only succeeds when the game is slowed down, input timing is likely the primary bottleneck. Conversely, if the player still misjudges the robot's direction even when allowed to pause and think, the designer should first examine the visual clarity of the controllable boundary and the pacing of early tutorials.
