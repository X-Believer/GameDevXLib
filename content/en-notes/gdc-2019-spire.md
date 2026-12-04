---
title: How does Slay the Spire decide whether a card needs a nerf?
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

Slay the Spire can offer a new card after a battle. Once selected, it enters the deck that the player will draw from in future fights. The timing of that reward and the rest of the deck both affect its result. The talk starts from a real balancing question and follows what the developers check after a high win rate catches their attention.

**GDC 2019 · Anthony Giovannetti · Mega Crit Games**\
**Reading material.** This study follows the full public English machine transcript, including the Q&A from roughly 22:33 to 35:19, alongside the 22-page slide deck. The transcript mishears a few names and repeats material at the end. The timestamps are starting points for checking the recording. [GDC recording](https://www.youtube.com/watch?v=7rqfbvnO_H0) · [Conference slides](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf) · [Time-coded transcript](https://dklassic.github.io/GDC-transcript/?v=7rqfbvnO_H0)

A balance table tells you that a card called Madness appears unusually often in winning decks. Before changing it, Giovannetti asks **when players typically get it**. The event that offers it tends to appear late in Act III. Runs that end in the first two acts have little chance even to enter the sample. A hasty nerf would use card statistics to compensate for the way the sample was formed. [10:48–11:44 · Madness](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=648s) · [Slide 13](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=13)

## What makes a card worth taking?

Some cards give a deck its direction. Others fill small holes in many different decks. Both can be valuable despite very different pick and win rates. The team worries about combinations that both overwhelm other strategies and are easy to assemble repeatedly. A reward screen can offer three cards while leaving experienced players with only one sensible choice. Corruption and Dead Branch, in contrast, can produce an extraordinary chain of effects but cannot be ordered at the start of a run. Players might pass on Corruption before ever seeing Dead Branch. Missing the combination and later completing it both keep decisions interesting. [03:00–06:07 · Cards and combinations](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=180s) · [Slides 7–8](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=7)

The Q&A supplies a sharper counterexample. If repeated healing lets a player finish every fight in ideal condition, the optimal move becomes postponing the end. That can be as powerful as a rare explosive combo, but it spends the player’s time differently. The former rewards repetition. The latter pays off a build. Ask how often players can reach a powerful state and, once there, whether their most profitable next move is enjoyable. [22:55–24:29 · Q&A on healing](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1375s)

## Follow an anomaly back to its cause

**Choose the denominator.** Two especially dedicated early testers played far more runs than everyone else. Weight each run equally and those two strategies can dominate an average. Compare that with Madness. One bias gives a few individuals too many observations. The other restricts acquisition to survivors. Try aggregating by player and grouping by act reached. These are editorial suggestions for investigating the data. The talk does not give a randomized causal estimate of the card’s effect. [11:18–12:25 · Early testers](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=678s)

**Find the hesitation the metrics miss.** Run records uploaded at death or victory include players who never say a word. On a stream, a player may explain why a relic makes them sigh or why a winning run felt tedious. One source offers breadth. The other can reveal an explanation worth testing. Ascension tiers offer another grouping, but players unlock levels progressively and choose whether to use them. Different tiers also contain different populations. [09:05–10:46 · Collecting run data](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=545s) · [15:49–18:53 · Ascension and streams](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=949s)

**Keep observing after the patch.** Early internal testing saw nearly daily builds. During Early Access, adventurous players could stay on the test branch while the main branch received weekly changes. Daily challenges shifted from another form of difficulty competition toward unusual rule combinations, changing the intended experience. The Q&A also recalls late-night hotfixes. Giovannetti says he would consider a two-week rhythm next time. Make feedback available for the next decision at a cadence the team can maintain. [14:17–15:41 · Release cadence](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=857s) · [19:18–20:18 · Daily challenges](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1158s) · [33:41–35:12 · Release costs](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=2021s)

## A UE experiment: is a late-game ability really too powerful?

Suppose restoring shields on a kill appears only in the third-stage reward pool of your roguelike. Record one row per reward opportunity with build, anonymous run ID, difficulty, stage, current health, candidate abilities, chosen ability, and eventual completion. **Include opportunities where the ability appeared and the player declined it.** Otherwise you record only its users.

Compare win rates for holders and nonholders across all runs, then restrict the comparison to the same build and difficulty and to players who reached stage three and saw the ability. A shrinking difference warrants investigating acquisition bias. If a gap remains, inspect runs for healthy players or particular builds that preferentially choose it. The decision is still self-selected, so the result supplies the next question to test. Finally look at something a replay can reveal: do players leave a weak enemy alive to keep restoring shields? That behavior says more about what a change might encourage than overall win rate by itself.
