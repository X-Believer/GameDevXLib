---
title: "How Two Platforms and a Non-Stop Panda Carry a Score-Attack Game"
subtitle: The player shapes the terrain while speed, coin color, and two platform slots determine what a route is worth.
kind: Jam 作品分析
group: GMTK 2024
categories:
- jams
- design
year: '2024'
sourceAuthors:
- Colisan
keywords: Built to Scale, panda, platforms, speed, scoring
status: 榜单与作者说明对读
sources:
- label: That Time I Got Reincarnated as a Panda and had to Collect Coins by Rolling Away on Built-to-Scale Platforms · creator’s game page
  url: https://colisan.itch.io/that-time-i-got-reincarnated-as-a-panda-a-h-t-c-c-b-r-a-o-b-t-s-p
- label: GMTK 2024 · official category results
  url: https://itch.io/jam/gmtk-2024/results
---

<span id="turn-the-world-around-the-character" aria-hidden="true"></span>

## Letting the Terrain Drive Turning and Pace

In this game, the panda rolls forward on its own. Instead of steering the character directly, the player drags the mouse to build platforms in its path and scrolls the wheel to resize them. At most two platforms can exist on screen at the same time, and shrinking one too thin causes it to vanish.

Built on top of those two inputs, the scoring system ties points directly to momentum: each coin’s value depends on the panda’s speed at the moment of collection, with red coins accelerating the character and blue coins slowing it down. Choosing a layout that feels safer can therefore dampen that momentum and cost the player higher points. [Creator’s game page](https://colisan.itch.io/that-time-i-got-reincarnated-as-a-panda-a-h-t-c-c-b-r-a-o-b-t-s-p)

<span id="why-watch-exactly-two-platforms" aria-hidden="true"></span>

## Why a Two-Platform Cap Shifts Player Attention

Suppose the first platform is currently carrying the panda forward while the second is already positioned just ahead of the next coin. In that state, there is no slot left to build farther down the course.

To place a new platform ahead, the player might shrink the first one to free up a slot, yet doing so while the panda still relies on that support risks dropping the character early. This two-platform limit shifts attention away from simply plotting a distant destination and focuses it on the exact moment the current support has finished its job. Higher speed shrinks that decision window even further while raising the score value of every coin along the way.

<span id="use-footage-to-explain-a-score-difference" aria-hidden="true"></span>

## Using Short-Run Footage to Explain Score Gaps

To diagnose how runs diverge under these rules, we recommend having two testers record three passes through the same coin section and log four details per run: entry speed, total coins collected, whether the panda was squeezed between platforms, and which platform disappeared first.

A higher score on the same stretch can stem from two very different causes—either collecting the same set of coins at a higher speed, or simply collecting more coins—and those explanations point toward different level adjustments. Notably, the creator provides a dedicated quick restart that fits this kind of short-loop comparison well, and the game went on to rank first in Overall in 2024. [Category results](https://itch.io/jam/gmtk-2024/results)
