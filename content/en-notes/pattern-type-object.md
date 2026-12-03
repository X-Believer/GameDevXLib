---
title: "When you add a monster type, which differences belong in data?"
subtitle: "Separate \"what type it is\" from \"how much health it has left\". Then, check if the new behavior can be expressed by existing rules."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Prototype Data Monster Configuration"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Tracking Types and Defining Behavior", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260"}]
---

## How long do a monster and a creature each live?

The type object encapsulates the common characteristics of a group of monsters into a shared entity. The original author also noted two costs: the team needs to manage the lifecycle of the type object, and defining new behaviors with data is often more difficult than changing numerical values. If two ice elves are generated from the same type configuration, they can share a common base life, but not their current health. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260)

## A new requirement for testing the expressiveness of configurations

First, create a version where "blood volume is twice that of the normal type," and test it by simply modifying the base values. Then, add the requirement that "the creature changes its behavior after being hit by fire for the first time." This latter requirement includes trigger conditions, a one-time state, and a switch between behaviors. If the existing configuration only describes basic life and speed, adding a multiplier field would not be sufficient to fully express it. It is clearer to have the runtime remember whether the trigger has been activated, and then decide which rule to choose, rather than stuffing all variables into a shared type.

## Testing Hot Update with Two Instances

Generate two characters of the same type. First, damage one of them, then modify the base health of the other type. Two things need to be checked during acceptance: whether the other character was accidentally damaged, and whether the generated character should be updated with the new type. The second question allows the project to adopt different conventions, but both save files and editor previews should follow the same conventions. This ensures that "adding a new line of type data" will not accidentally alter ongoing encounters.
