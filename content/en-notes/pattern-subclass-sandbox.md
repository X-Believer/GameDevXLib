---
title: "Every Mechanism Lights Up and Plays a Sound—How Much Should the Base Class Take On?"
subtitle: "Based on the dependency list of the three level mechanisms, determine which operations are worth being included in the common base class."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Subclass Sandbox – Subclass of the Base Class; Dependencies; Mechanism API"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · What operations should be provided?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/subclass-sandbox.markdown#L242-L302"}]
---

When building an interactive level system, developers often start with a few objects that share basic behaviors: toggling states upon triggering, lighting up indicators, and playing prompt sounds. To make assembling subclass behaviors convenient, the base class often absorbs these call entries one by one, yet continuously stuffing cross-system operations into the base class quickly saddles the entire inheritance tree with heavy interface overhead.



## Operations Written for Subclasses Also Require Budgeting

When discussing game design patterns, Nystrom examined an organizational approach where the base class provides a set of operations, and derived classes use them to define their own behaviors. If the base class offers too few operations, subclasses often end up bypassing it to directly access external systems; conversely, if the base class provides too many, it gradually becomes aware of every system involved, including audio, physics, and presentation.

Nystrom specifically emphasizes caution regarding operations that are only used by one or two derived classes. Once added to the base class, their maintenance costs are no longer isolated to those specific cases, but are instead borne by the entire inheritance hierarchy.

<span id="skills-required-for-creating-three-mechanisms" aria-hidden="true"></span>

## Mapping Capabilities Across Three Mechanisms

Consider the three mechanisms featured in this site's example: a pressing door, timing lights, and a lifting bridge.

All three mechanisms switch their active states and emit status notifications, while only the lifting bridge is responsible for driving track movement. Following clear responsibility boundaries, unified state transitions and status notifications can be placed on a common layer, leaving track movement handled by the bridge itself. If the team later decides to introduce five different track mechanisms, it will be worth reviewing whether that set of track calls has formed a common protocol worth extracting. Automatically turning every capability into a protected method simply leaves creators of new mechanisms facing an increasingly extensive menu of tools.

<span id="verify-boundaries-with-a-modification" aria-hidden="true"></span>

## Verifying Boundaries with Two Targeted Modifications

Once the common layer and subclass responsibilities are separated, two specific modifications can test whether the boundary holds up:

1. **Adjusting a shared rule**: Change the trigger point for the prompt sound from "received input" to "state switch successful". When all three mechanisms are expected to follow this rule, making a single modification in the shared layer proves its value.
2. **Adjusting a localized behavior**: Individually modify the motion interpolation of the lifting bridge, and then check whether the code related to the timing lights is forced to re-understand track details.

The first change measures the benefits brought by sharing, whereas the second measures the cost of excessive coupling. Because this discussion focuses on architectural trade-offs, teams still need to observe actual change frequencies in real projects before locking in their abstractions.
