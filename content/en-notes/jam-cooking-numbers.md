---
title: "When a Robot Meal Has Multiple Recipes, What Should the Level Validate?"
subtitle: A mathematical assembly line lets players build their own solution and asks designers to distinguish the expected output from a reference layout.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Q34
keywords: arithmetic puzzles, equivalent solutions, processing nodes, output validation
status: 评委入选记录与作者说明对读
sources:
- label: Cooking (by the) Numbers · creator’s game page
  url: https://q34dev.itch.io/cooking-by-the-numbers
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

Players often wire up a complete puzzle network, hit run, and watch the level reject their work simply because the layout differs from the designer's reference solution. In Cooking (by the) Numbers—one of several titles featured in Mark’s Favourites in 2025—the creator turns numbers into ingredients. A starting value passes through nodes that apply mathematical operations, and players build the connections themselves to deliver a target number to the robot. The game explicitly allows multiple solutions, with mechanics following the creator’s public description. [Creator’s game page](https://q34dev.itch.io/cooking-by-the-numbers) · [Organizer’s results](https://itch.io/jam/gmtk-2025/results)

<span id="the-robot-orders-a-result" aria-hidden="true"></span>

## The Robot Orders a Result, Not a Fixed Layout

When players are free to wire nodes in their own way, the strictness of the validation logic defines what the level actually teaches. A validator that recognizes only the example layout can reject a completely valid answer. Conversely, a validator satisfied with a single lucky constant can let players slip past the intended lesson altogether.

<span id="does-it-work-for-one-input-or-for-a-family-of-inputs" aria-hidden="true"></span>

## Validating One Input vs. a Family of Inputs

To see how these validation criteria diverge, consider an exercise set up for this archive: start at 2 and aim for 6. Under this single condition, building a path that multiplies by three and building one that adds four both succeed.

If the task is simply to make one dish using limited nodes, the level should accept both solutions. However, if the task is to build a machine that triples any incoming order, the validator must test against a wider set of inputs. Introducing 3 as a second input immediately separates the two designs: the multiplying machine outputs 9, while the adding machine outputs 7. Let the wording of the task define success first, and then choose test inputs that enforce that exact definition rather than letting hidden test cases redefine the goal.

<span id="can-players-inspect-an-intermediate-result" aria-hidden="true"></span>

## Debugging Mid-Transit: Can Players Inspect Intermediate Results?

Once a level supports multiple valid paths and multi-input testing, players need clear visibility to debug why a machine fails on a secondary input. In your prototype, try stopping a number in transit and asking playtesters what just happened to it and what happens next.

If players have to mentally rerun the entire line from the beginning just to figure out the current state, displaying the latest value directly on each connection can be more effective than adding a hint button. Even so, new visual feedback requires its own playtesting. Putting every intermediate answer onto the diagram might encourage players to rely on blind adjustment until the final output happens to match.
