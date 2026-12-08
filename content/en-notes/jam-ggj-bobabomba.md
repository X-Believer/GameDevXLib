---
title: "Why Do Ice Cubes in BOBABOMBA!!! Take Four Moves to Melt?"
subtitle: Knowing when ice will fall and counting the turns it will occupy explain why an empty landing spot can lose its value.
kind: Jam 作品分析
group: Global Game Jam · 蒙特利尔 Concordia 站
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Nicolas Boyer
- Chris
- D
- Giovanna Pacheco
keywords: BOBABOMBA, merging, spatial planning, ice, countdown, bubble tea
status: 作者材料与评选记录对读
sources:
- label: Creators’ rules and credits
  url: https://l86o.itch.io/bobabomba
- label: Concordia site results
  url: https://itch.io/jam/cgd-ggj-25/results
---

Picture yourself mid-session in *BOBABOMBA!!!*, moving a spoon to drop ingredients into a cup so matching pieces merge into larger ones, all building toward bringing two giant popping boba together. Near the bottom sits a pair that needs just one more matching piece to combine, but an ice cube blocks the middle. In that moment, the widest open space in the cup is not necessarily the most valuable spot—what actually matters is keeping a clear path open to that waiting pair. [Creators’ rules](https://l86o.itch.io/bobabomba)

<span id="a-promising-spot-in-the-cup-can-expire" aria-hidden="true"></span>

## How a Four-Move Timer Shifts Board Value

The upper-right display alerts you to when the next ice cube will drop, and once inside the cup, an ice cube cannot merge and will only melt after your next four moves. Together, these mechanics supply two distinct pieces of planning information:

* **Incoming hazards:** You can anticipate when a new obstacle is about to enter the cup.
* **Clearance countdown:** You can count exactly how many actions the current block will continue to occupy space.

Even while an ice cube sits completely still, the strategic value of its neighboring spaces shifts with every move as that four-step timer ticks down. [Creators’ ice rules](https://l86o.itch.io/bobabomba)

<span id="an-obstacles-lifetime-changes-how-far-ahead-you-plan" aria-hidden="true"></span>

## Planning Horizons and What to Track in Prototypes

To isolate how this duration shapes player decisions, sketch a narrow cup on paper with just a thin gap on either side of an ice cube. If the ice were to melt on the very next move, you would simply try to preserve a direct route for the waiting merge. Change its lifetime to four moves, however, and you are forced to decide which corner you are willing to sacrifice for temporary storage. This paper exercise is designed strictly to illustrate planning horizons without simulating actual fall physics or collisions.

When testing different ice lifetimes in a prototype, tracking how long players survive tells only part of the story. Logging two behavioral signals provides much clearer insight:

1. Which side of the cup players designate as temporary storage while blocked.
2. Whether they successfully resume their original merge plan once the ice melts.

If melting routinely occurs out of the player's sight, the rule alters the board state without actually informing player choices. During playtests, you can verify whether the timer is working as intended by asking testers to explain why they deliberately dropped a piece on the opposite side.

According to the creators, the project won the 2025 Concordia GGJ event, and local public results list four ratings with first-place finishes in both Overall and Enjoyment. This analysis relies solely on the published rules and local score sheets; we have not played the game ourselves or attempted the final merge described by the team. [Creators’ page](https://l86o.itch.io/bobabomba) · [Local results](https://itch.io/jam/cgd-ggj-25/results)
