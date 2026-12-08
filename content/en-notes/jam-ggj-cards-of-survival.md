---
title: "Why Can a Village Still Lose Life with More Inventory in Cards of Survival?"
subtitle: One end-of-day calculation separates the total stockpile from the shortage that actually matters.
kind: Jam 作品分析
group: GGJ Next 2026 · 菲律宾
year: '2026'
categories:
- jams
- design
sourceAuthors:
- Yelzy
- Rhe_Rivius
- Jinneu
keywords: Cards of Survival, Philippines, GGJ Next, Godot, cards, thresholds, settlement
status: 作者材料与获奖记录对读
sources:
- label: Creators’ full rules
  url: https://yelzy.itch.io/cards-of-survival
- label: Jam submission and creative background
  url: https://itch.io/jam/g4c-ggj-2026/rate/4433234
- label: GGJ Next national award records
  url: https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners
---

<span id="does-the-village-need-another-field-today" aria-hidden="true"></span>

## When Day-End Settlement Checks the Shortest Plank

Picture staring at your hand right before clicking "End Day": the village granary is stocked with crops, yet water is down to its final unit. Playing a high-yield crop card at that moment may still fail to get the village through the night. Under the author's published rules, a run starts with five cards on the first day and draws two additional cards each day thereafter. At day's end, if any single reserve among crops, water, sunlight, or population drops to zero, the village loses one life, and losing all three ends the run. Clicking to end the day is therefore an active decision—players have a window to inspect which reserve is sitting closest to the edge before triggering settlement. [Creators’ end-of-day rules](https://yelzy.itch.io/cards-of-survival)

<span id="two-villages-with-the-same-total-inventory" aria-hidden="true"></span>

## Two Allocations Sharing the Same Eight-Unit Total

To isolate how that zero-threshold operates, this archive uses a paper example comparing two villages that both start at `[1, 1, 2, 2]` with two resource units to allocate. Village A pours both points into crops to reach `[3, 1, 2, 2]`, while Village B splits the gain between crops and water to form `[2, 2, 2, 2]`. Next, draw one of four slips representing the four resources and subtract one unit from the named reserve. On a water draw, Village A hits zero and loses a life, whereas Village B survives the night regardless of which slip comes up. Both villages held eight units in total, making the critical check at settlement which draw can empty an individual reserve.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/cards-water-risk-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="Both villages have eight units. Village A has one water and village B has two. Removing one costs A a life.">
  <figcaption>Archive paper example. Follow the water row; the other three reserves stay as they were in this draw.</figcaption>
</figure>

Equal draw probabilities and a flat one-unit penalty are simplified assumptions built for this paper test. If an upcoming disaster is telegraphed to target only crops, concentrating resources into a single reserve becomes far more attractive. When prototyping your own card UI, try asking playtesters right before settlement which card removed which danger, checking whether they can answer solely from what the interface communicates.

<span id="why-bring-disasters-into-a-card-game" aria-hidden="true"></span>

## Balancing Disaster Uncertainty with Today's Actions

In their submission statement, the developers noted that the project grew out of elders' memories of hunger, disasters, and survival, leading them to adopt the Outgrow Hunger theme. Randomness keeps tomorrow's harvest from ever being guaranteed, while the visible resource panel grounds players in the concrete actions they can still take today. GGJ Next named the title the Philippines' Best National Game in the 2026 Expert division; this analysis follows the browser-build rules and the team's submission statement. [Creative background](https://itch.io/jam/g4c-ggj-2026/rate/4433234) · [GGJ award list](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners)
