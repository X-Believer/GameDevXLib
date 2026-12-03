---
title: "Character A leaves during its update. Why does character B miss its turn?"
subtitle: "A single trip through the three elements is sufficient to understand what semantics should be defined for adding and removing elements in a game loop."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Update Method Traversal Deletion Tick Frame Boundary"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Be careful when modifying the object list during updates", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284"}]
---

## Both the list and the execution order have changed.

The Nystrom update method chapter discusses the addition and deletion of elements during the traversal of an object list. If the container is changed immediately during an update, the positions of subsequent elements will be altered. The team needs to define who is eligible to act at the beginning of a frame, as well as when the creation or destruction of members becomes effective within that frame. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284)

## The names A, B, and C can reproduce the scenario

This archive arranges three names in a Python list in sequence. When accessing A, A is immediately removed, leaving the list as [B,C]. In the next iteration, the new index 1 is reached, and the actual access order becomes A, then C. This result merely illustrates the specific behavior of this traversal method. The containers and traversal methods used in UE projects may have different validation rules, and actual validation should be performed at the update entry.

## Write a convention for "Can this frame still move?"

One alternative is to only record addition and removal requests within a frame, and update the list during the next iteration. If A can eliminate B who has not yet acted in this frame, it is necessary to mark B's logical state separately. When it's B's turn, check first. Separating 'deletion from the container' from 'immediately invalidating from gameplay' not only protects the iteration process but also ensures that characters who have already exited the game do not act suddenly again. During testing, swap the order of A and B, and then check which frame C is updated for the first time.
