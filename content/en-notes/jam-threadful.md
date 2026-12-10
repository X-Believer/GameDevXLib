---
title: "One Thread, Two Sides: Mending Mechanics and Spatial Choices in Utterly Threadful"
subtitle: A platform can remain visible through the embroidery hoop while being unusable from the other side.
kind: Jam 作品分析
group: GMTK 2021
categories:
- jams
- design
year: '2021'
sourceAuthors:
- CountThrepe
- Aveaf
- Invisii
- Luis
keywords: embroidery, platforms, two layers, resources, route planning
status: 榜单与作者说明对读
sources:
- label: Utterly Threadful · creator’s game page
  url: https://countthrepe.itch.io/utterly-threadful
- label: GMTK 2021 · official category results
  url: https://itch.io/jam/gmtk-2021/results
---

In the indie game Utterly Threadful, players step into the role of a small ghost helping an elderly friend mend tears across an embroidery hoop. Rather than treating traversal as a simple race to the exit, the game binds platforming directly to the act of repair. Tethered to a spool of thread, the ghost pulls out lines that double as walkable platforms and the very material required to stitch the fabric back together. Because the spool holds a finite supply, every bridge laid down immediately deducts from the resources needed to finish the objective.

<span id="every-stitch-has-two-sides" aria-hidden="true"></span>

## Dual Planes and Single-Sided Footing

Grasping the heart of this design begins with the spatial relationship between the front and back of the cloth. Repairing a tear requires the ghost to weave back and forth across both sides of the fabric, and the rules strictly track which side owns each newly created line. Although players can see threads resting on the opposite side through the weave, the ghost can only stand on platforms created on its current side. Even when two lines occupy the exact same screen coordinates, a platform stitched on the back never provides footing while the character is on the front, nor does touching a thread automatically flip the character over. This separation between what is visible and what is solid forces players to maintain two overlapping yet independent mental maps at once. [Creators’ game page](https://countthrepe.itch.io/utterly-threadful)

<span id="one-shortcut-spends-the-same-resource-twice-over" aria-hidden="true"></span>

## A Constructed Dilemma of Budget and Return Routes

To see how these rules generate meaningful tension, consider a hypothetical spatial choice built around the core mechanics. Suppose a wide gap blocks the ghost's path; the most immediate solution is to pull a thread across and bridge the divide. Yet that bridge consumes the exact same thread reserve needed to mend the upcoming tear. A deeper complication emerges when planning the return trip: if the player builds that bridge on the front side to cross over, but the next phase of stitching requires operating from the back, the front-side bridge cannot serve as a pathway back. Every single line drawn alters two variables simultaneously—the remaining thread budget and the viable routes available on the opposite plane. If the user interface only communicates how much thread remains, numbers alone cannot clarify which side of the fabric a given line belongs to, leaving players vulnerable to misjudging their footing.

<span id="walk-a-route-on-both-sides-of-the-paper" aria-hidden="true"></span>

## A Paper Prototype for Testing Spatial Clarity

Before translating dual-plane mechanics into full levels, designers can run a simple tabletop exercise to gauge cognitive load without relying on actual game metrics or prior playtesting data. Fold a sheet of transparent paper in half to represent the front and back layers of the fabric, and mark a ribbon into ten equal segments to act as a sample budget. In this hypothetical walkthrough, the participant spends four segments to bridge a gap on the front layer, leaving six segments in reserve, and is then asked to plan a return path from the back layer by pointing out the next valid foothold before making a jump. If this diagnostic exercise reveals that participants keep accurate track of their six remaining segments yet repeatedly mistake which layer a line occupies, the priority fix is visual clarity—such as rendering far-side threads as dashed lines—rather than simply adding more ribbon to the budget.

By turning the physical logic of embroidery into a two-sided resource puzzle, Utterly Threadful builds substantial strategic depth out of a compact set of rules. On the official Overall leaderboard for GMTK Game Jam 2021, the game placed third. [Category results](https://itch.io/jam/gmtk-2021/results)
