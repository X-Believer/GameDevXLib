---
title: "The Cube Returned to Its Start, So Why Did the Flower Become Something Else?"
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

You twist a 2×2×2 cube to shift a plant onto an adjacent face, then immediately twist that same layer back. The cube sits in its starting orientation once again, yet the plant you started with has turned into something else entirely.

<span id="track-the-face-and-the-objects-form-separately" aria-hidden="true"></span>

## Position and Form: Two Separate Ledgers

In the published rules of SIDE EFFECTS, players manipulate a 2×2×2 grid-like cube, rotating rows and columns to move objects across different faces. Each face carries an icon representing a distinct environmental effect that triggers whenever an object lands on it.

If a seed receives water first and sunlight second, it blooms into a flower; if it hits the sun before getting watered, it meets a completely different fate. Solving a puzzle therefore demands tracking each object's history of interactions alongside its physical coordinates. To clear a stage, every object must reach its specific target form while all of them end up gathered on the exact same face.

However, these transformations are not merely one-way traps. The creator notes that objects in the game possess full life cycles—a withered tree can be rejuvenated, and a shut-down robot can be rebooted. Thus, the most accurate takeaway isn't that changes are strictly irreversible, but rather that restoring a spatial position does not necessarily restore an object's state. [Creators’ game page](https://slamdan.itch.io/side-effects)

<span id="why-is-turning-back-different-from-undo" aria-hidden="true"></span>

## Why Turning Back Is Not an Undo

Treating a reverse input as an undo button quickly breaks down under these rules. To see why in a stripped-down prototype, track the seed, sprout, and flower states on one card while tracking the object's position with a separate token. On each turn, move the token first, then apply the new face's effect. When you turn the cube back, that move can restore the position while simultaneously triggering another effect on the return step. A true undo system must restore both kinds of state—position and form—including any changes that cascaded from the move, because turning back only reverts the spatial half of the equation.

<span id="find-the-step-the-player-misunderstood" aria-hidden="true"></span>

## Diagnostic Testing: Finding Where Players Get Lost

During playtesting, a targeted two-step exercise helps isolate whether a puzzle is failing on readability or spatial depth. Give a player two two-step sequences running in opposite directions, and before they act, ask them to predict the object's face and form after each step. If their position predictions are accurate while their form predictions frequently miss, improving visual transformation feedback is a strong first priority. When both predictions are right and the player still cannot gather all objects onto a single face, spatial planning is doing the real work in the puzzle.

*SIDE EFFECTS* was one of several Mark’s Favourites in 2025, and the mechanics detailed here follow the creators’ account. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
