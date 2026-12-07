---
title: "Does Halving All Enemy Health Help a Player Stuck on a Jumping Platform?"
subtitle: "Separate action execution, route judgment, and failure costs, and then decide what difficulty options control."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 108 Difficulty, Auxiliary, Level Design, Failure Cost, Parameter Adjustment"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 108", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options"}]
---

When a cave level combines ore identification, continuous platforming jumps, and map reading, a tester can solve every puzzle cleanly yet still fall repeatedly at the very last jumping platform. Halving global enemy health does almost nothing to resolve that platforming failure.

<span id="difficulty-preset-should-describe-what-players-will-experience" aria-hidden="true"></span>

## Describe Concrete Experience Instead of Abstract Labels

If a settings menu only offers labels like "Easy" or "Hard," players still have to fail once just to discover which underlying mechanics actually changed. Following XAG 108, a game should provide presets across different challenge levels while also allowing players to tune specific mechanics individually and change difficulty mid-game without losing progress.

Manual and automatic save systems also directly govern the cost of repetition after a failure. Making the interaction between difficulty adjustments and save behavior explicit lets players anticipate what they will experience before jumping back in, rather than guessing through trial and error.

<span id="finding-the-one-dimensional-axis-using-failure-records" aria-hidden="true"></span>

## Isolate the Three Axes of the Cave Sequence

To pinpoint the exact axis that needs adjustment, this site breaks the cave's platforming sequence into three separate stages—determining the landing point, performing the jump, and retracing the path after a failure—and pairs each stage with a targeted option:

* **Determining the landing point:** Auxiliary landing point markers clarify the target spot before takeoff.
* **Performing the jump:** Extending the allowable jumping window softens the timing requirement for input execution.
* **Retracing the path after failure:** Adding checkpoints right before the jumps cuts down the repetitive traversal after a mistake.

Each change reshapes a distinct part of the player experience. A player who enjoys pathfinding and puzzle solving but has slower manual execution can keep the puzzles intact and adjust only the jumping conditions, whereas another player may simply want to reduce the need to retrace the same route repeatedly.

<span id="check-whether-the-option-can-take-effect-when-needed" aria-hidden="true"></span>

## Verify Mid-Run Behavior and Option Descriptions

To check whether an option takes effect when needed, restore from the last checkpoint, enable the jump assist, and intentionally fail one more time. During that test, verify whether the updated setting stays active, whether the checkpoint rolls back unexpectedly, and whether the post-fall route matches what the interface promises.

Pair each setting with a single behavioral description that can be verified on the spot—such as "Still able to jump after leaving the platform edge for a short time." Then ask someone encountering the settings menu for the first time to pick their own options based on the specific difficulty they are facing.
