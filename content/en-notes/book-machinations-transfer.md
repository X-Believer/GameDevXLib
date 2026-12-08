---
title: "When a Rivet Is Missing, Should Craft Take Two Planks?"
subtitle: Use the resource flows and activation rules in the published excerpt of Game Mechanics, Chapter 5, to pinpoint when materials disappear.
kind: 章节研读
group: 'Game Mechanics: Advanced Game Design · 第五章'
categories:
- books
- design
sourceAuthors:
- Ernest Adams
- Joris Dormans
keywords:
- Machinations
- resource pools
- crafting
- pull all or none
- material reservation
- state connections
- game mechanics
status: 出版社第五章节选研读
sources:
- label: Pearson / Peachpit · Chapter 5 excerpt, printed pages 79–96
  url: https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf
- label: Publisher’s contents and edition · ISBN 9780321820273
  url: https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273
related:
- book-internal-economy
---

You walk up to the workbench carrying two planks and no rivet. You press Craft, no crate appears, and both planks vanish from your inventory. When that happens, start by checking which recipe model you are dealing with: if the recipe lets you reserve materials for an unfinished order, the UI needs to show where the planks went; if the recipe requires all ingredients before starting, trace what deducted the planks before the rivet check passed.

The publisher’s excerpt from Chapter 5, Machinations, of the English edition of Game Mechanics: Advanced Game Design covers printed pages 79–96 and ends with converters. The workbench, inventory quantities, and test sequence below are examples for this archive. [Chapter 5 excerpt](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf) · [Book contents](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

<span id="where-are-the-resources-and-who-moves-them" aria-hidden="true"></span>
## Separating Pools, Connections, and Activation Timing

In Machinations, pools record quantities and resource connections specify how much can move at a time. Connecting two nodes only establishes a possible flow; whether transfer occurs depends on when a node activates and which side pushes or pulls. A player pressing a button can trigger a node once, whereas a factory node might attempt to pull materials every timestep. Keeping those decisions separate in a graybox makes it much easier to tell two bugs apart: losing a plank every second while standing next to the bench points to a different mistake than removing one item too few on a single click. [Printed pages 83–86 · Resource connections and activation](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=5)

<span id="one-failed-recipe-can-distinguish-two-implementations" aria-hidden="true"></span>
## Using One Failed Attempt to Contrast Pulling and Deductions

Under pulling rules, a node can take whatever inputs are available or require every input needed for that activation before taking anything. Represent the two planks and the single rivet as two incoming connections into one crafting node. If a single click promises an immediately finished crate, the missing-rivet test has a clear expectation: 2 planks, 0 rivets, and 0 crates. Next, add one rivet and click Craft again; the expected counts become 0 planks, 0 rivets, and 1 crate. Running the failure before the success can also catch leftover deduction state that leaked out of the failed attempt. [Printed page 86 · Two rules for insufficient input](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=8)

Another design may let players hand over planks first and leave a partially built crate at the bench. In that case, draw a separate pool for materials committed to this order so what is still missing shows up immediately. If a player cancels the order, ask where the planks should go. When three teammates give three different answers, the diagram has already surfaced a design rule that still needs to be written.

<span id="who-disables-the-button-and-who-deducts-the-materials" aria-hidden="true"></span>
## Keeping Button Availability and Execution Checks Separate

The interface can use current inventory to decide whether the button is enabled, while the workbench still needs an execution condition of its own. Walk through two orders on paper where each checks inventory while the same last rivet is present, and then the orders settle one after the other; only the first one to execute should complete. This contention case applies the book’s model to an archive exercise, and the project still has to choose its actual concurrency control. It highlights two distinct moments in time: the interface judging what was available when it rendered the button, and the bench judging what is still available when the order executes. [Printed page 92 · State-dependent activation](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=14)
