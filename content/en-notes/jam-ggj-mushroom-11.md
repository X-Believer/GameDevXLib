---
title: "Why Does Erasing a Corner of the Character Move It Forward in Mushroom 11?"
subtitle: From the New York jam prototype to the award-winning mobile edition, changing shape does the work of platformer movement.
kind: Jam 作品分析
group: Global Game Jam 2012 · 纽约
year: '2012'
categories:
- jams
- design
sourceAuthors:
- Untame
keywords: Mushroom 11, fungus, regrowth, geometry, touch, Apple Design Awards 2017
status: 作者材料与获奖记录对读
sources:
- label: Untame · mechanics and prototype history
  url: https://untame.com/mushroom11
- label: Apple · 2017 Design Award recipients
  url: https://www.apple.com/uk/newsroom/2017/06/apple-design-awards-celebrate-the-best-in-innovation-and-creativity/
---

Imagine a specific scenario: on flat ground in a side-view level, you are guiding a regenerating organism toward a low opening, with a wall or a slope nearby. In almost any conventional platformer, moving right means pressing or pushing right. In Mushroom 11, however, you use a pointing device or touch to erase part of the mass—and the most useful place to touch is often on the exact opposite side of the direction you want to go.



## Where you touch and where the body goes can differ

Normally, pressing right makes a character walk right. Mushroom 11 replaces direct directional input with a cycle of erasing and regrowth. The developer, Untame, describes the organism as a body that maintains its overall size. When you erase part of the mass, other parts grow in response; by trimming it carefully, you can make the body grow taller, roll, or even separate into pieces. [Untame on movement and deformation](https://untame.com/mushroom11)

This mechanic decouples finger movement from immediate spatial translation. What the player actually needs to learn is a structural relationship: how does changing a local shape alter future contact with walls and the ground? Because new growth changes where the body has support, the organism moves as a result. Consequently, the exact same finger movement can serve a completely different purpose on open ground than it does at the mouth of a narrow gap.



## Separate size from shape with twenty-four counters

To isolate the two variables of fixed overall size and changing outline, we can use a discrete exercise on paper.

Draw an exit two cells high on a sheet of paper, then arrange twenty-four counters into a block of six columns and four rows. Keeping the total number fixed, you may move counters from one part of the shape to another outer edge. A 6×4 block cannot pass through the two-cell exit unchanged. Yet when you rearrange those same counters into a 12×2 shape, the total remains twenty-four cells while fitting neatly along the low opening.

While this paper exercise lets you pick the new positions directly to separate area from outline, the game itself governs regrowth through its own underlying rules, which must be observed in play.

Used as a prediction test before a playtest, this paper setup also helps diagnose design issues. Ask a newcomer to mark on paper which part they expect to erase before attempting a low passage, then have them try it in the game. If the actual outcome surprises them, asking a few follow-up questions separates what the controls, appearance, and physical behavior each need to communicate: did they select the wrong spot, fail to see where the body grew, or simply expect the mass to stay put?

Similarly, when introducing a new player to a mechanic like this, ask which side they plan to erase before they try a passage, then watch how the contact points actually shift. If they predict the right direction but repeatedly catch on an edge, the issue likely lies in shape feedback or input scale. If they cannot even decide which side to touch, adding a wall or a slope will often expose the teaching gap far better than narrowing the exit further.



## When did the award arrive?

Looking at the timeline of the project, its touch controls were refined over several years. Untame traces the game from its origin at a 2012 Global Game Jam (GGJ) at New York University, to a 2015 PC release, and finally to a 2017 mobile edition. [Studio timeline](https://untame.com/mushroom11)

Apple named Mushroom 11 a 2017 Apple Design Award recipient, highlighting mobile-specific features such as multi-touch gestures and a left-handed mode. When referencing those touch controls in a design discussion, it is best to cite the 2017 mobile edition, while tracing the original concept back to the 2012 prototype. [Apple award record](https://www.apple.com/uk/newsroom/2017/06/apple-design-awards-celebrate-the-best-in-innovation-and-creativity/)
