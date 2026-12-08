---
title: "Turning Car Repair into Co-op in Keling: When Should Teammates Switch Roles?"
subtitle: Plot the ten-minute shift order by order to find where customer calls, parts deliveries, or repairs start to queue.
kind: Jam 作品分析
group: GGJ Next 2026 · 印度尼西亚
year: '2026'
categories:
- jams
- design
sourceAuthors:
- Fractalistic Games
keywords: Keling, Bengkel Keliling, Indonesia, co-op, service queues, handoffs
status: 作者材料与获奖记录对读
sources:
- label: Team’s game and version notes
  url: https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c
- label: GGJ Next national awards
  url: https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners
---

<span id="why-can-a-busier-workshop-finish-no-more-cars" aria-hidden="true"></span>

## Why a Busier Workshop Can Finish No More Cars

Picture a repair shop a few minutes into a ten-minute shift: calls keep coming in, someone rushes to pick up every line, and a mechanic sprints to the bay only to stand there waiting. According to Fractalistic Games’ Early Access description, players have ten minutes to handle customers, manage spare parts, and complete repairs, switching between customer service, delivery, and repair along the way.

Separating intake from parts logistics exposes where the real bottleneck sits. Answering a call only registers demand; if the required part is still in transit, a teammate who rotates to the repair station early still has to wait. Rather than simply testing who presses buttons fastest, *Keling* asks whether two players can read the floor and recognize which stage needs help right now. [Team’s rules and version notes](https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c)

<span id="draw-timelines-for-three-repair-orders" aria-hidden="true"></span>

## Tracing Three Hypothetical Orders to See How Delivery Delays Snowball

To isolate how delays propagate across these three stages, this archive constructed a two-person paper model. While the published game specifies the ten-minute overall limit, the per-task durations below are archive assumptions: three orders arrive at opening, taking one minute to accept, two minutes to deliver a part, and two minutes to repair.

In the first run, Player A accepts all three calls back-to-back, while Player B begins deliveries sequentially at minute 1 as soon as the first order is logged. Parts arrive at minutes 3, 5, and 7. Provided Player A starts each repair the moment its part arrives, the third order finishes at minute 9—just inside the ten-minute window.

Next, hold every other variable constant and change only the single-part delivery time to three minutes. Arrival times shift to minutes 4, 7, and 10. Even with zero idle gap between part arrival and repair start, the third order cannot finish until minute 12, missing the ten-minute cutoff.

This paper exercise also serves as a practical diagnostic for co-op interface design. Run the model once showing only the total count of accepted orders, then run it again with each order tagged “waiting for part” or “ready to repair,” counting how many times teammates walk to a workstation where no work can begin. If players still find themselves constantly asking each other whether a job is ready after adding those state labels, the next thing to inspect is whether they can tell which order each part belongs to.

<span id="which-award-and-which-version" aria-hidden="true"></span>

## Source Version and Separate Award Records

Keeping source facts distinct from worked examples matters when analyzing an in-development title. The mechanics discussed here are drawn from the project’s Early Access description, whereas the three-order queue and minute-by-minute timings are this archive’s worked examples.

In the team’s public recognition records, GGJ lists the project as Indonesia’s Best National Game in the 2026 Expert division. Separately, the team also records finalist status for Own the Road in the G4C Student Challenge, which is a distinct selection. [GGJ awards](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners) · [Team’s records](https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c)
