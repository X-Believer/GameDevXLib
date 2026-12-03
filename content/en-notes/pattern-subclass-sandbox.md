---
title: "Every mechanism plays a sound and lights up. How much belongs in the base class?"
subtitle: "Based on the dependency list of the three level mechanisms, determine which operations are worth being included in the common base class."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Subclass Sandbox – Subclass of the Base Class; Dependencies; Mechanism API"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · What operations should be provided?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/subclass-sandbox.markdown#L242-L302"}]
---

## Operations written for subclasses also require budgeting

Nystrom discusses an organizational approach where the base class provides a set of operations, and the subclass uses these to define its own behavior. If the base class provides few operations, the subclass often needs to directly access external systems; conversely, if the base class provides many operations, it gradually becomes aware of all systems involved, such as audio, physics, and performance. The author emphasizes the importance of keeping operations that are only used by one or two derived classes, as their maintenance costs would be borne by the entire inheritance hierarchy.

## Skills Required for Creating Three Mechanisms

In this example of the website, features such as the pressing door, timing lights, and lifting bridge will all switch states and emit status notifications; only the lifting bridge is responsible for driving the track movement. The unified state transitions and notifications can be placed on a common layer, with the track movement being handled by the bridge itself. If the team decides to introduce five different track mechanisms, it's worth reviewing whether this set of calls has formed a common protocol that should be adopted. Automatically making all capabilities protected methods will present new mechanism creators with an increasingly extensive menu of tools to choose from.

## Verify boundaries with a modification

Change the trigger point for the prompt sound from "received input" to "state switch successful". When all three mechanisms should follow this rule, a single modification can be valuable. Also, individually modify the motion interpolation of the bridge, and check whether the code related to the timing lights needs to re-understand the track details. The first change measures the benefits brought by sharing, while the second measures the cost of excessive coupling. This discussion focuses on design choices, and we still need to observe the frequency of changes in real projects.
