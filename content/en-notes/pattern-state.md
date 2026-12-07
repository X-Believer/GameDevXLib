---
title: "Characters Can Run and Aim at the Same Time, So Why Not Create a New State for Every Combination?"
subtitle: "Two state axes can evolve independently; the priority of who consumes the same button still needs to be defined clearly."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "State Machine, Parallel States, Input Consumption, State Pattern"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Concurrent State Machines", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492"}]
---

When building an action game, a character often has to manage locomotion states like standing or running alongside equipment variations like being unarmed or holding a bow. If you try to capture every possible pairing inside a single enumeration, your codebase will quickly fill up with repetitive conditional branches such as "running with a bow" or "standing with a bow."

<span id="there-are-two-independent-issues-so-lets-keep-them-separate-for-now" aria-hidden="true"></span>

## Keep Independent Problems Separate with Concurrent State Machines

Because movement and equipment handling are two separate concerns, the cleanest approach is to keep them decoupled from the start. In his discussion of concurrent state machines, Nystrom noted that multiple state machines can run side by side, with each managing its own associated actions, while specifically pointing out that in certain situations one machine needs to consume the input first. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492)

<span id="a-single-button-may-have-different-meanings-on-both-sides" aria-hidden="true"></span>

## Resolving Input Conflicts Through Clear Consumption Priority

Once multiple state machines run in parallel, a single button press can easily carry meaning for more than one system. Imagine a scenario where a character is moving and opens the equipment menu at the same time. At that moment, the directional keys can both steer the character and navigate the menu options. Passing raw input directly to both state machines simultaneously could cause the player to walk right off a platform while trying to select an item.

To prevent this, the example presented here suggests establishing a clear consumption rule: when the menu is open, it receives navigation input first, and only unconsumed inputs are forwarded to the movement system. This specific priority order may not fit every game; what matters most is ensuring that any single action can be traced in the logs to a unique consumption outcome.

<span id="perform-a-small-audit-using-state-combinations" aria-hidden="true"></span>

## Running a Quick Audit Across State Combinations

To catch hidden overlaps between parallel systems, you can perform a lightweight audit using state combinations. Start by mapping out the four pairings between "on the ground or in the air" and "unarmed or holding objects," then trigger a jump, an equipment switch, and a menu toggle once inside each combination.

If duplicated animation playback or double resource deductions show up only within a specific pairing, it usually indicates that both systems responded to the exact same input. Conversely, if a particular combination is not supposed to exist in your game at all, block it before the transition happens rather than leaving the animation or UI layers to clean up the invalid state afterward.
