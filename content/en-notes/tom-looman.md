---
sourceAuthors: ["Tom Looman"]
year: ""
keywords: ""
title: "Tom Looman's UE C++ Tutorials"
subtitle: "Start with Project Orion, then follow Looman’s tutorials on C++ gameplay systems and performance profiling."
kind: "教程导读"
group: "开发者教程"
categories: ["authors", "engine", "source"]
status: "资料导读"
sources: [{"label": "Introduction to Project Orion", "url": "https://tomlooman.com/unreal-engine-sample-game-action-roguelike/"}, {"label": "Tom Looman Tutorial Homepage", "url": "https://tomlooman.com/"}]
---

<span id="starting-from-project-orion" aria-hidden="true"></span>

## Tracing a Full Feature in Project Orion

Once you can write a basic Actor in Unreal Engine, Tom Looman’s Project Orion gives you a complete feature set to trace from end to end. Rather than reading every file upfront, start by triggering an ability successfully inside the project, then trace the execution path step by step: follow where the input lands, locate the check that permits the Action to run, and identify what supplies the visible feedback on screen or in the UI. [Introduction to Project Orion](https://tomlooman.com/unreal-engine-sample-game-action-roguelike/)

As you build on that foundation, lifecycle and multiplayer edge cases naturally surface. If a state later disappears after a respawn, or a newly joining client misses existing state, use that exact symptom to pick the next guide from the collection.

<span id="continue-reading" aria-hidden="true"></span>

## Systematic Tracing and Further Reading

When working through the material, start by selecting a single system and tracing the function calls all the way from the initial input to the final game state. Keep a side-by-side record of your own implementation alongside the example code, making sure to note the engine version and the exact steps for reproduction.

The resource hub lists public tutorials, example projects, and paid courses side by side. [Tom Looman Tutorial Homepage](https://tomlooman.com/) From there, you can continue reading through either the C++ tutorial track or the optimization tutorial track depending on what your project needs next.
