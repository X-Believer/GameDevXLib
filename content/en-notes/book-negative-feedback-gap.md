---
title: Why can one extra player keep a losing team exactly as far behind?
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

The trailing team gets extra help. The other side is still four points ahead. Did the catch-up mechanic work? A final score alone cannot distinguish a lead that is still widening from one that has stopped growing. Adams and Dormans’ basketball model makes the distinction visible.

**Reading scope.** The publisher supplies five pages of Chapter 6, *Common Mechanisms*, covering printed pages 113–117, from around Figure 6.13 through Figure 6.22. The excerpt includes resource loops, a regulation model, and a comparison of positive- and negative-feedback basketball. [Chapter 6 excerpt](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf) · [Publisher’s contents](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## Trace a path that comes back to where it began

A team taking the lead changes the state of the game. For that to form a feedback loop, the lead must also change some rule that affects future scoring. Both basketball variants in the book adjust team size in response to the gap. Adding a player to the leading side gives the existing lead a chance to grow faster. Adding a player to the trailing side pushes in the opposite direction. The authors invite readers to compare both scoring curves and their difference. In the illustrated case, the trailing side has enough help to stabilize the gap. It still finishes behind. [Printed pages 116–117 · The two basketball rules](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf#page=4)

## Use a hand calculation to measure the pace of a comeback

In the archive’s exercise, both teams start with two players. Each player on Team A averages 0.6 points per round, while each player on Team B averages 0.4. Use those averages for the calculation. At equal strength, A scores 1.2 per round and B scores 0.8, so A gains 0.4 per round. Give B a third player once it trails by at least three points. Its scoring rate rises from 0.8 to 1.2. It can now match A’s pace, but the points it lost before crossing the threshold are still on the board. A real match will fluctuate. This calculation compares the expected trends.

If the design goal is to stop the disadvantage growing, this rule may be enough. If B is supposed to have a meaningful chance of closing the gap in the last ten rounds, consider how strong the bonus is, when it triggers, and how much time remains. Even a large advantage can arrive too late for a team to act on it.

## Plot three quantities before changing the reward

After each round, record both teams’ cumulative scores, the gap, and the change in that gap during the round. Mark when the extra player joins. If both teams keep scoring while the change in the gap stays close to zero, the observations support a stable lead. If a player repeatedly joins and leaves around the same score difference, check when the threshold is evaluated. Introduce the same disadvantage at the start, halfway through, and with one round remaining. Does the same rule produce the kind of contest you want at each stage?
