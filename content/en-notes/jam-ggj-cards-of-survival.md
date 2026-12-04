---
title: How can a village with more supplies still lose health in Cards of Survival?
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

## Does the village need another field today?

Crops are plentiful but water is nearly gone. A generous crop card may still fail to save the night. The rules start the first day with five cards and add two each day thereafter. If any of crops, water, sunlight, or population reaches zero at day’s end, the village loses one life. Losing all three ends the game. Ending the day is a decision: players can inspect their weakest reserve before pressing the button. [Creators’ end-of-day rules](https://yelzy.itch.io/cards-of-survival)

## Two villages with the same total inventory

Both villages start at `[1, 1, 2, 2]` and have two units to add. A puts both into crops and gets `[3, 1, 2, 2]`; B splits them between crops and water to get `[2, 2, 2, 2]`. Draw one of four slips and take one unit from the named resource. A loses a life on a water draw. B has enough of every resource to get through the night. Both began with eight units, so the useful question at settlement is which draw can empty a reserve.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/cards-water-risk-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="Both villages have eight units. Village A has one water and village B has two. Removing one costs A a life.">
  <figcaption>Archive paper example. Follow the water row; the other three reserves stay as they were in this draw.</figcaption>
</figure>

Equal probabilities and a one-unit loss are assumptions of this paper test. If the next disaster is known to affect only crops, concentrating resources can become attractive. Before settlement in your own card UI, ask players which card removed which danger. Can they answer from what the interface shows?

## Why bring disasters into a card game?

The team’s submission cites elders’ memories of hunger, disasters, and survival and its choice of the Outgrow Hunger theme. Randomness makes tomorrow’s harvest uncertain, while today’s reserves still give players something to act on. GGJ Next named it the Philippines’ **Best National Game in the 2026 Expert division**. This reading follows the browser-build rules and the team’s submission statement. [Creative background](https://itch.io/jam/g4c-ggj-2026/rate/4433234) · [GGJ award list](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners)
