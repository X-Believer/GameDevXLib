---
title: The cube turns back. Why is the flower different?
subtitle: A move can restore a position while leaving behind the effects of the environments it visited.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- SlamDan
- JonShmon
- Barnaff
- SirNewton
- Sham
- MudiDudi
keywords: cube, state machines, order of operations, spatial puzzle
status: 评委入选记录与作者说明对读
sources:
- label: SIDE EFFECTS · creator’s game page
  url: https://slamdan.itch.io/side-effects
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

## Track the face and the object’s form separately

Turning a row or column of the 2×2×2 cube moves objects between faces. Icons signal each face’s effect. The creators illustrate the importance of order with a plant: water followed by sunlight can produce a flower, while the reverse order produces a different result. Finish by bringing every object to its target form on the same face. The cube’s final orientation does not tell the whole history. [Creators’ game page](https://slamdan.itch.io/side-effects)

## Why is turning back different from undo?

Track seed, sprout, and flower on one card and position with a separate token. After a turn, move the token, then apply the new face’s effect. Turning back can restore the position and trigger another effect. A true undo needs to restore both kinds of state, including any changes that cascaded from the move.

## Find the step the player misunderstood

Give someone two two-step sequences in opposite directions. Before acting, ask for the object’s face and form after each step. Accurate positions but incorrect forms suggest improving transformation feedback. When both predictions are right and the objects still cannot be gathered on one face, spatial planning is doing the real work.

*SIDE EFFECTS* was one of several Mark’s Favourites in 2025. The rules follow the creators’ account. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
