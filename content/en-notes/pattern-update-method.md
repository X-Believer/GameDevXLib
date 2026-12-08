---
title: "Character A Exits During an Update—Why Did Character B Skip Its Turn This Frame?"
subtitle: "A single trip through the three elements is sufficient to understand what semantics should be defined for adding and removing elements in a game loop."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Update Method Traversal Deletion Tick Frame Boundary"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Be careful when modifying the object list during updates", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284"}]
---

During a single frame's update loop, if Character A triggers an exit and is immediately removed from the active list while executing its own logic, Character B—sitting right behind it—can end up skipped entirely for that frame. Understanding why this happens requires looking past individual character scripts and examining the underlying container holding the roster and how it is traversed.

<span id="both-the-list-and-the-execution-order-have-changed" aria-hidden="true"></span>

## Index Shifts Caused by Mutating Containers Mid-Traversal

The issue of adding or deleting objects while traversing an update list is discussed in Nystrom's Update Method chapter. When a loop sequentially steps through an object list, immediately altering the container mid-pass shifts the positions of all subsequent elements. To prevent structural mutations from disrupting execution order, a team needs clear rules defining who is eligible to act at the start of a frame, as well as the exact point at which members created or destroyed mid-frame take effect.

<span id="the-names-a-b-and-c-can-reproduce-the-scenario" aria-hidden="true"></span>

## Reproducing the Skipped Turn with Three Names

To observe this index shift directly, this archive arranged three names—A, B, and C—in sequence inside a Python list. When traversal accesses A at index 0 and immediately removes A from the list, the container shrinks on the spot to `[B, C]`. On the very next iteration, the loop advances to the new index 1, landing directly on C. As a result, the actual access sequence becomes A followed by C, leaving B completely bypassed.

This test result, however, only illustrates the specific behavior of this particular traversal approach when an element is removed immediately. Containers and traversal mechanisms used in UE projects may follow entirely different validation rules, so actual verification should always be performed directly at the project's real update entry point rather than assuming identical behavior across all containers.

<span id="write-a-convention-for-can-this-frame-still-move" aria-hidden="true"></span>

## Separating Container Removal from Gameplay Invalidation

> Nystrom describes the removal boundary as “defer removals until you're done walking the list.” [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284)

One alternative for handling mid-frame changes is to record addition and removal requests during the current traversal and apply those updates to the roster before the next iteration begins. If gameplay rules allow A to eliminate B before B has had a chance to act in the same frame, the system also needs to mark B's logical state separately so that the loop checks B's eligibility first when B's turn arrives.

Decoupling "deletion from the container" from "immediate invalidation from gameplay" protects the active traversal from index corruption while ensuring that characters who have already exited the match do not unexpectedly act one last time. When testing this convention, swap the order of A and B to verify both outcomes, and check which frame a newly spawned Character C receives its very first update.
