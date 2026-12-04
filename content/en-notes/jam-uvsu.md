---
title: Should undo in UVSU take back a command or an entire role?
subtitle: When hero and enemy take turns, returning to the round that holds a decision can matter more than rewinding a few seconds.
kind: Jam 作品分析
group: GMTK 2023
categories:
- jams
- design
year: '2023'
sourceAuthors:
- dietzribi
- Mothense
keywords: turns, role reversal, reset, undo, puzzles
status: 榜单与作者说明对读
sources:
- label: UVSU · creator’s game page
  url: https://dietzribi.itch.io/uvsu
- label: GMTK 2023 · official category results
  url: https://itch.io/jam/gmtk-2023/results
---

## Your previous self becomes the next opponent

UVSU is a puzzle platformer built around dealing with your earlier actions. Follow one platform through a pair of rounds. As the hero, you choose when to cross. As an enemy, the same position can mark where you need to intercept that movement. A route that leaves the later role without room to act gives you a reason to rewind a whole iteration.

Players alternate roles across rounds, taking a turn as hero and then as enemy. The wisdom of a move may become clear only after changing sides. The creators point out two pause-menu actions: restart this round, or go back to the previous round. They revise decisions at different levels. [Creators’ game page](https://dietzribi.itch.io/uvsu)

## The failure is here, but the mistake might be one round back

If the current character should jump a moment earlier, resetting this round is enough. If the earlier self left the wrong action behind, repeating the current round cannot repair it. The distance of a rewind should reflect which commitments the player wants to keep. Two similar button names risk erasing a whole segment when someone only wants a small adjustment.

## Write an acceptance test for both actions

Put the actions from two rounds on different-colored cards. Resetting the current round must leave the first card intact. Returning to the previous round should allow an earlier decision to change and subsequent consequences to be resolved again. Give the cards to someone unfamiliar with the interface. Can they choose the appropriate button from its label alone?

*UVSU* ranked third in Overall and second in Enjoyment in 2023. [Category results](https://itch.io/jam/gmtk-2023/results)
