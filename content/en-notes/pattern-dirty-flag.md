---
title: The parent moved three times. How often must its sign be updated?
subtitle: Follow one observable read of a world position to see when lazy updates actually save work.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: dirty flag, scene graph, deferred update, transform, cache invalidation
status: 公开书稿选节与实例推演
sources:
- label: Author’s manuscript · Deferred recalculation and cache invalidation
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/dirty-flag.markdown#L141-L190
---

## Several changes can share the work of one read

Nystrom explains dirty flags through local and world transforms. When local data changes, the previously computed world transform can become stale. If nothing reads the result yet, recalculation can wait. Every change must still invalidate the results that depend on it. Otherwise the next reader has no way to know it just received an old value. [Relevant passage in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/dirty-flag.markdown#L141-L190)

## Try a sign attached to a moving parent

Give the sign a local x coordinate of 4. Move its parent to 12, then 15, then 20. The resulting world positions are 16, 19, and 24. If someone reads the position only after all three moves, computing 24 once is enough. If the camera reads the sign after every move, it must receive all three values. Marking the cache dirty cannot eliminate any of those necessary calculations. Compare the implementations using the same sequence of reads, so losing an intermediate result never counts as a speedup.

## The write path you forget is the one worth testing

Suppose scripts, editor drags, and network corrections can all move the parent. If only the script interface marks descendants dirty, dragging the parent can leave a wrong position on screen until a later script move appears to fix it. In a regression test, change the parent through each of the three real entry points and read the world position afterwards. Once each path reliably invalidates the cache, its hit rate becomes a meaningful performance measure.
