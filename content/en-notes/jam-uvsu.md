---
title: "Undoing in UVSU: Roll Back a Command or a Role?"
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

Following a single platform across a pair of rounds is the most direct way to understand UVSU, a puzzle platformer built around dealing with your earlier actions. Players alternate roles across consecutive rounds, taking a turn as the hero and then switching to the enemy. As the hero, you choose when to cross that platform; as the enemy, the exact same position can mark where you need to intercept that movement. The wisdom of a move may become clear only after changing sides, and a route that leaves the later role without room to act gives you a clear reason to rewind a whole iteration.

<span id="your-previous-self-becomes-the-next-opponent" aria-hidden="true"></span>

## Two Levels of Decision Under Alternating Roles

The creators of UVSU explicitly point out two pause-menu actions: restarting the current round or going back to the previous round. [Creators’ game page](https://dietzribi.itch.io/uvsu) Although these two options look similar on the surface, they revise player decisions at fundamentally different levels. UVSU ranked third in Overall and second in Enjoyment in 2023 [Category results](https://itch.io/jam/gmtk-2023/results), and this two-tiered undo structure sits at the core of how players manage cross-round puzzles.



## The Failure Is Here, but the Mistake Might Be One Round Back

Deciding how far to rewind depends entirely on where the actual mistake lives. If you already know when the current character should jump and simply missed the timing by a fraction of a second, resetting this round is enough. However, if you realize that your earlier self left the wrong action behind in the previous turn, repeating the current round cannot repair the situation.

The distance of a rewind should reflect which commitments the player still wants to keep, allowing them to stay focused on the puzzle rather than fighting the controls. From a UI perspective, giving these two actions overly similar button names risks causing a player to erase a whole segment of progress when they only wanted to make a small timing adjustment.

<span id="write-an-acceptance-test-for-both-actions" aria-hidden="true"></span>

## Writing a Card-Based Acceptance Test for Both Actions

If you are building a prototype with a similar multi-layered rewind system, you can verify your implementation using a straightforward paper acceptance test. Write down the actions from two consecutive rounds on different-colored cards. Triggering a reset of the current round must leave the first card completely intact, whereas returning to the previous round should allow an earlier decision to change and force all subsequent consequences to be resolved again.

Once the underlying logic passes this check, hand both colored cards to someone unfamiliar with your interface and ask them to pick the right pause-menu option. Testing whether a player can choose the appropriate button from its label alone is a practical way to catch confusing terminology before writing extra tutorial screens.
