---
title: Why does a reused damage number follow its previous target?
subtitle: The target, timer, and visibility of a floating label show which state an object pool must clean up between borrowers.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: object pool, references, lifetime, delayed callback, generation counter
status: 公开书稿选节与实例推演
sources:
- label: Author’s manuscript · Reused objects aren’t automatically cleared
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235
---

## The address survives after the job changes

Nystrom points out that fields left behind by a previous use often contain plausible values. That can make them harder to spot than uninitialized data. An idle object in a pool can also keep other objects alive through references it holds. Imagine a damage number following character A, returning to the pool, and immediately appearing over B. If the second use changes only its text and color, the old target survives and the number can suddenly leap back over A’s head. [Relevant passage in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235)

## Why is hiding the old label insufficient?

In this archive’s example, each checkout receives an increasing generation number. Generation 8 schedules a fade for one second later. Half a second later, the label returns to the pool and is checked out again as generation 9. Even after the target changes to B, the old callback can still hide B’s label. Clear known subscriptions and timers on return. For callbacks that may already be queued, compare their saved generation with the current one before applying the effect. The first measure releases the old resources. The second protects the next borrower’s state.

## Force the same slot to be reused

Limit the test pool to one slot. Show a red negative number following A, then a green positive number following B. Check which character it follows, its color, its visibility after the original deadline, and whether it still holds a reference to A after returning. This targeted test costs less than waiting for combat to reuse the same instance by chance. It also tells you more about whether the pool works than an allocation counter alone.
