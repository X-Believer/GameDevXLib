---
title: "How Slay the Spire Decides Whether a Card Needs a Nerf"
subtitle: Madness, Ascension, and a healing counterexample in the Q&A suggest an experiment that can actually explain an ability choice.
kind: GDC 精读
group: GDC 2019
categories:
- gdc
- design
year: '2019'
keywords:
- Slay the Spire
- balance
- Madness
- numerical design
- selection bias
- roguelike
speakers:
- Anthony Giovannetti
status: 全场转录精读
related:
- gdc-2019
- gdc-2012
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=7rqfbvnO_H0
- label: GDC · conference slides
  url: https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf
- label: Community-hosted machine transcript
  url: https://dklassic.github.io/GDC-transcript/?v=7rqfbvnO_H0
---

At the end of a fight, *Slay the Spire* can offer the player a new card. Once picked, that card enters the deck the player draws from in future encounters, meaning its eventual performance depends on both when it arrives and what the deck already contains. In his GDC 2019 talk, Anthony Giovannetti of Mega Crit Games starts from a concrete balancing question and walks through what the developers check after a high win rate flags a card for attention. This archive draws on the full public English machine transcript—covering the opening, main presentation, and Q&A from roughly 22:33 to 35:19—alongside the 22-page slide deck; because the transcript mishears a few proper names and repeats material near the end, the timestamps serve as starting points for checking the recording alongside the slides. [GDC recording](https://www.youtube.com/watch?v=7rqfbvnO_H0) · [Conference slides](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf) · [Time-coded transcript](https://dklassic.github.io/GDC-transcript/?v=7rqfbvnO_H0)

## Check Sample Composition Before Touching Card Numbers

Suppose a balance table shows that a card named Madness appears unusually often in winning decks. Before adjusting its numbers, Giovannetti asks when players actually obtain it. The event that grants Madness tends to show up late in Act III, which means runs ending in the first two acts rarely even get a chance to enter that sample. Nerfing the card on the spot would mean using card balance changes to compensate for how the sample was filtered in the first place. [10:48–11:44 · Madness](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=648s) · [Slide 13](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=13)

<span id="what-makes-a-card-worth-taking" aria-hidden="true"></span>
## Defining "Worth Taking": Consistency and Play Patterns Matter

A card does not need sky-high pick or win rates to justify its place in the pool. Some cards establish a deck's core direction, while others plug minor gaps across many different archetypes; both can be valuable despite looking very different on a spreadsheet. What worries the Mega Crit team is a combination that clears two thresholds at once: it overwhelms competing strategies in power, and players can assemble it reliably run after run. When that happens, a reward screen may display three cards while leaving experienced players with only one sensible pick.

Corruption and Dead Branch illustrate the opposite case. Together they can trigger an extraordinary chain of effects, yet players cannot guarantee that pairing from the start of a run and may pass on Corruption long before seeing Dead Branch. Missing the synergy on one run and completing it on another keeps the decision space engaging. [03:00–06:07 · Cards and combinations](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=180s) · [Slides 7–8](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=7)

The Q&A introduces a sharper counterexample. If repeatable healing allows a player to end every encounter in ideal condition, the optimal line of play becomes stalling the end of combat. That loop can rival a rare explosive combo in raw power, yet it spends the player's time in a fundamentally different way: one rewards repetitive grinding, while the other pays off a build decision. Evaluating a candidate for a nerf therefore requires asking two questions: how reliably can players reach that power spike, and once they do, is their most profitable next move actually fun? [22:55–24:29 · Q&A on healing](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1375s)

<span id="follow-an-anomaly-back-to-its-cause" aria-hidden="true"></span>
## Tracing a Metric Anomaly Back to Its Cause

Before changing a card, developers need to verify that their aggregation hides no structural skew and pair telemetry with qualitative observation:

* **Pick the right denominator:** During early testing, two especially dedicated testers logged far more runs than anyone else. Weighting every run equally let those two players' habits dominate the overall average. Placed alongside the Madness example, one skew comes from a few individuals generating disproportionate observations, while the other restricts card acquisition to late-run survivors. As an editorial investigation practice, aggregating metrics by individual player and grouping runs by the act reached helps separate card strength from sample composition—though the talk itself presents diagnostic investigation rather than randomized causal estimates of a card's effect. [11:18–12:25 · Early testers](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=678s)
* **Look for the hesitation metrics miss:** Automated run logs uploaded upon death or victory capture silent players at scale, whereas livestreams expose the reasoning behind a choice—why a player sighs upon seeing a particular relic, or why a winning run still felt tedious. Telemetry supplies breadth, while stream observations surface hypotheses worth testing. Ascension tiers offer another natural way to slice the data, yet because players unlock levels progressively and opt into them voluntarily, each tier reflects a distinct player population that must be accounted for when reading the numbers. [09:05–10:46 · Collecting run data](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=545s) · [15:49–18:53 · Ascension and streams](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=949s)
* **Keep watching after the patch ships:** Early internal development saw nearly daily builds; once the game entered Early Access, players eager to experiment stayed on the test branch while the main branch received weekly updates. Daily challenges also evolved after launch feedback, shifting from another flavor of difficulty ladder toward unusual rule combinations that changed the intended goal of a run. In the closing Q&A, Giovannetti recalls late-night hotfixes and notes he would consider a two-week cadence next time—a reminder to keep feedback flowing into the next decision at a pace the team can realistically sustain. [14:17–15:41 · Release cadence](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=857s) · [19:18–20:18 · Daily challenges](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1158s) · [33:41–35:12 · Release costs](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=2021s)

<span id="a-ue-experiment-is-a-late-game-ability-really-too-powerful" aria-hidden="true"></span>
## Applying the Check: Testing a Late-Game Ability in a UE Roguelike

To adapt this diagnostic workflow to your own Unreal Engine roguelike prototype, set up a lightweight reward-logging experiment. Suppose an ability that restores shields on a kill appears only in the third-stage reward pool and starts showing an elevated win rate. Instead of logging only final builds, record one row per reward opportunity containing the build version, anonymous run ID, difficulty, current stage, current health, candidate abilities offered, the chosen ability, and eventual run completion. Crucially, log every offer where the ability appeared and the player declined it; otherwise, the dataset captures only its adopters.

Start by comparing overall win rates between holders and nonholders across all runs, then narrow the comparison to runs on the same build and difficulty where players reached stage three and actually saw the ability offered. If the win-rate gap shrinks under that filter, investigate acquisition bias before touching the ability's numbers. If a clear gap remains, review sample runs to see whether high-health players or specific archetypes disproportionately pick it; because players still self-select the ability, that remaining gap points to the next hypothesis to test rather than a final verdict. Finally, check a signal only replays can reveal: do players intentionally leave a weak enemy alive to farm shield regeneration before ending the fight? That in-combat behavior tells you far more about what a balance change will encourage than headline win rate alone.
