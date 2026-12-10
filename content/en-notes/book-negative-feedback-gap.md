---
title: "Why Adding a Player to the Trailing Team Might Only Freeze the Score Gap"
subtitle: Use Chapter 6’s negative-feedback basketball model to compare scores, the score gap, and the rate at which that gap changes.
kind: 章节研读
group: 'Game Mechanics: Advanced Game Design · 第六章'
categories:
- books
- design
sourceAuthors:
- Ernest Adams
- Joris Dormans
keywords:
- Machinations
- negative feedback
- positive feedback
- catch-up mechanics
- negative-feedback basketball
- score gap
- balance
status: 出版社第六章节选研读
sources:
- label: Pearson / Peachpit · Chapter 6 excerpt, printed pages 113–117
  url: https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf
- label: Publisher’s contents and edition · ISBN 9780321820273
  url: https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273
related:
- book-internal-economy
---

Suppose you are tuning a catch-up mechanic, grant an extra player to the trailing team, and still see them finish four points behind when the final whistle blows. Looking at the final score alone makes it hard to tell whether the mechanic actually worked, because a single end-of-match margin cannot distinguish a lead that kept widening from one that stopped growing. Adams and Dormans’ basketball model makes that difference visible. In the publisher’s public excerpt from Chapter 6, Common Mechanisms, printed pages 113–117 (from around Figure 6.13 through Figure 6.22) lay out resource loops, a regulation model, and a direct comparison between positive- and negative-feedback basketball [Chapter 6 excerpt](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf). [Publisher’s contents](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

<span id="trace-a-path-that-comes-back-to-where-it-began" aria-hidden="true"></span>

## Trace the Feedback Loop Before Judging the Outcome

When one team takes the lead, that event alone only marks a change in the current game state. For a true feedback loop to form, that lead must feed back through the game rules to alter future scoring rates. Both basketball variants in the book adjust team size based on the current score difference. Adding a player to the leading team gives the existing advantage a chance to compound, whereas adding a player to the trailing team pushes the system in the opposite direction.

The authors invite readers to examine both teams’ cumulative scoring curves alongside the gap between them. In the book’s illustrated case, the extra help given to the trailing side is enough to stabilize the gap and keep the deficit from deepening, yet the trailing team still finishes behind. [Printed pages 116–117 · The two basketball rules](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf#page=4) The negative-feedback loop is functioning as a brake on runaway leads, even though its strength stops short of producing a comeback.

<span id="use-a-hand-calculation-to-measure-the-pace-of-a-comeback" aria-hidden="true"></span>

## Measure Comeback Pace with a Hand-Calculated Model

To see exactly how much an extra player changes the pace of a match, the archive uses a simplified hand-calculated exercise. Both teams start with two players, where each player on Team A averages 0.6 points per round and each player on Team B averages 0.4 points per round. Using those expected averages for accounting, Team A scores 1.2 points per round (`2 × 0.6`) at equal strength while Team B scores 0.8 points per round (`2 × 0.4`), meaning Team A widens its lead by an average of 0.4 points each round.

Now introduce a catch-up rule: once Team B trails by at least three points, it receives a third player. With three players on the court, Team B’s average scoring rate climbs from 0.8 to 1.2 points per round (`3 × 0.4`). At this point, Team B matches Team A’s scoring pace and the average gap stops growing, but the three-point deficit accumulated before crossing the threshold remains on the scoreboard. Of course, a real match will have random fluctuations from round to round; this ledger only compares expected trends rather than guaranteeing fixed per-round or production outcomes.

Whether this behavior counts as a success depends on your design intent. If your goal is simply to stop a disadvantage from growing worse, matching the leader’s scoring pace may be enough. However, if Team B is supposed to have a realistic chance of closing the gap over the final ten rounds, you must weigh the strength of the bonus, when it triggers, and how much time remains. Even a substantial catch-up bonus can arrive too late in a match for a team to act on it.

<span id="plot-three-quantities-before-changing-the-reward" aria-hidden="true"></span>

## Plot Three Quantities Before Tuning the Reward

Before tweaking any reward values, start by logging a baseline dataset: track both teams' cumulative scores, the running score differential, and the per-round differential change, while marking the exact timestamps when extra players join. If both sides keep scoring after the mechanism kicks in, the overall gap stops widening steadily, and the per-round changes fluctuate around zero, those patterns support the explanation that the regulator is curbing further divergence. Even so, you still need to weigh these signals against your observation window and the actual cumulative gap. Tiny, consistent biases in the same direction can quietly add up over time, so a near-zero average change alone does not prove the score differential is permanently locked in.

When diagnosing unexpected behavior during playtests, prioritize two checks:

1. **Verify when the threshold is evaluated**: If a player repeatedly joins and leaves around the same score difference, check the exact point in the turn sequence where the threshold is calculated before altering reward sizes.
2. **Test the rule across match phases**: Introduce the exact same point deficit at the start of a match, halfway through, and with only one round remaining to verify whether a single rule produces the kind of contest you want at every stage.
