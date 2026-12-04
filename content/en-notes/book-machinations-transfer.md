---
title: If one rivet is missing, should crafting consume two planks?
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

Imagine a workbench recipe that needs two planks and a rivet. The player has enough wood and is missing the rivet. Decide what they should see after pressing Craft, then use the resource-flow notation from Game Mechanics to mark which store holds the materials and when a transfer can happen.

Imagine a workbench recipe that needs two planks and a rivet. The player has enough wood and is missing the rivet. Decide what they should see after pressing Craft, then use the resource-flow notation from Game Mechanics to mark which store holds the materials and when a transfer can happen.

The bench lists two planks and one rivet. You have the planks but no rivet. You press Craft. No crate appears, yet both planks disappear. That could be a bug, or the bench may have started an order without showing you the reserved materials. To decide what to change, first specify which transfer one click is supposed to authorize.

**Reading scope.** The publisher’s excerpt from Chapter 5, *Machinations*, of the English edition of *Game Mechanics: Advanced Game Design* covers printed pages 79–96 and ends with converters. The workbench, inventory quantities, and test sequence below are examples for this archive. [Chapter 5 excerpt](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf) · [Book contents](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## Where are the resources, and who moves them?

The authors use pools to record quantities and resource connections to specify how much can move at a time. Connecting two nodes makes a transfer possible. Whether it happens depends on when a node activates and which side pushes or pulls. A button might activate a node once, while a factory might try to pull materials every timestep. Keeping those decisions separate in a graybox helps distinguish two bugs: standing beside the bench drains a plank every second, or one click removes one item too few. [Printed pages 83–86 · Resource connections and activation](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=5)

## One failed recipe can distinguish two implementations

A pulling node can take whatever inputs are available or require every input for that activation before taking anything. Give one crafting node two incoming connections, one for two planks and one for a rivet. If one click promises an immediately completed crate, the missing-rivet case has a precise expectation: 2 planks, 0 rivets, 0 crates. Add one rivet and click again. The expected counts are now 0, 0, and 1. Running the failure before the success can also catch material deductions that leaked out of the failed attempt. [Printed page 86 · Two rules for insufficient input](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=8)

Another design might allow the player to hand over the planks and leave a partly finished crate at the bench. Draw a separate pool for materials committed to this order and immediately show what is still missing. Ask where the planks should go if the player cancels. If three teammates give three different answers, the diagram has uncovered a rule the design still needs.

## Who disables the button, and who deducts the materials?

The interface can use current inventory to enable the button. The bench still needs an execution condition of its own. Test two orders on paper. Each checks the inventory while the same last rivet is present, then the orders settle one after the other. Only the first to execute should complete. This contention case applies the book’s model to an archive exercise. The project must choose its actual concurrency control. The interface judged what was available when it displayed the button. The bench must judge what is still available when the order executes. [Printed page 92 · State-dependent activation](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=14)
