---
title: "When Adding a New Monster Type, Which Changes Belong in Data?"
subtitle: "Separate \"what type it is\" from \"how much health it has left\". Then, check if the new behavior can be expressed by existing rules."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Prototype Data Monster Configuration"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Tracking Types and Defining Behavior", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260"}]
---

Imagine a game designer iterating on a monster configuration table with two back-to-back requests: first, a variant with "twice the health of the normal type," and next, a variant that "changes its behavior after taking fire damage for the first time." While both look like adding a new monster type on the surface, they map to completely different architectural layers under the hood.

<span id="how-long-do-a-monster-and-a-creature-each-live" aria-hidden="true"></span>

## Sharing the Species vs. Owning the Instance

When using the Type Object pattern, the shared traits of a monster class are encapsulated into a reusable entity so multiple instances can reference the same configuration. However, the original author also highlighted two distinct costs to this approach: the team must actively manage the lifecycle of the type object, and defining brand-new behaviors through data is generally much harder than simply tweaking numerical values. Consider two ice elves spawned from the exact same type configuration—they can safely share a common base health value, but they cannot share their current remaining health. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260)

<span id="a-new-requirement-for-testing-the-expressiveness-of-configurations" aria-hidden="true"></span>

## Testing Configuration Expressiveness: Multipliers vs. State Switches

Those two design requests serve as a practical litmus test for how expressive your configuration schema really is:

1. **Pure numerical scaling (twice the normal health):** Designers can test this immediately by modifying the base values in data, without touching the underlying logic.
2. **Conditional behavior shift (changing behavior after the first fire hit):** This requirement bundles together a trigger condition, a one-time state flag, and a switch between behavior rules. If your current schema only describes base health and movement speed, simply tacking on a multiplier field will not be enough to express it.

Rather than cramming every transient variable into a shared type object, it is much cleaner to let the instance's runtime track whether the trigger has already fired, and then select the appropriate rule set accordingly.

<span id="testing-hot-update-with-two-instances" aria-hidden="true"></span>

## Verifying Hot-Update Conventions with Two Instances

To ensure that "adding a new row of type data" does not accidentally corrupt an ongoing encounter, you can run a hot-update acceptance test with two active instances of the same type. Spawn two characters sharing that type, damage only one of them, and then modify the type's base health.

During verification, check two specific outcomes:

* **State isolation:** Did the undamaged character accidentally lose health due to shared data?
* **Update propagation:** Should already-spawned characters update their stats when the underlying type changes?

For the second question, projects are free to adopt whichever convention fits their design best, provided that both save files and editor previews follow the exact same rule. Keeping that convention consistent ensures that expanding monster data remains predictable and safe for live encounters.
