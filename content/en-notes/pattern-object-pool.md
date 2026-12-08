---
title: "Why Does a Reused Damage Number Follow the Previous Character?"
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

<span id="the-address-survives-after-the-job-changes" aria-hidden="true"></span>
## Lingering State and Cross-Checkout Callbacks

When a floating damage number is reused during combat, the same object can serve very different display roles back to back. Imagine a damage number following character A, returning to the pool, and immediately appearing over B; if the second checkout updates only the text and color without clearing the previous target, the label can suddenly leap back over A’s head. Nystrom points out in his chapter on object pooling that fields left over from an earlier use often hold plausible values, making bugs harder to catch than uninitialized data, while references kept by idle pooled objects can also prolong the lifetimes of other objects. [Relevant passage in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235)

<span id="why-is-hiding-the-old-label-insufficient" aria-hidden="true"></span>

## Why Hiding the Label Is Not Enough

Simply hiding the previous label is not enough to sever ties with its old lifecycle. In this archive’s example, each checkout assigns an increasing generation number: generation 8 schedules a fade callback one second ahead, yet half a second later the instance returns to the pool and is checked out again as generation 9 over B, leaving the earlier queued callback able to hide generation 9 when its timer expires. Returning an object to the pool should therefore clear known subscriptions and timers, and any callback that may already be queued should compare its recorded generation against the current one before running—the former releases old resources, while the latter protects the next borrower’s state.

<span id="force-the-same-slot-to-be-reused" aria-hidden="true"></span>
## Testing Reuse with a One-Slot Pool

Rather than waiting for live combat to reuse the same slot by chance, you can cap the test pool at one slot and force a single deterministic reuse. Display a red negative number following A, then switch to a green positive number following B, and check which character it tracks, its color, its visibility after the original fade deadline, and whether it still holds a reference to A after being returned. This targeted check costs less than waiting for accidental reuse in combat and tells you more about whether the pool actually works than watching an allocation counter alone.
