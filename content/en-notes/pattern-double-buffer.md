---
title: "Why Does a Row of Indicator Lights Sometimes Light Up in One Frame and Sometimes in Two?"
subtitle: Separate the read and write buffers so the gameplay rule sets the propagation speed independently of object update order.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: double buffering, snapshot, same-frame propagation, causality, update order
status: 公开书稿选节与实例推演
sources:
- label: Author’s manuscript · Not Just for Graphics and Buffered Slaps
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/double-buffer.markdown#L287-L424
---

Picture three indicator lights arranged in a row: light A on the left starts lit, light B in the middle reads A, and light C on the right reads B. If all three lights are already on by the end of the first frame, it is worth checking whether C read the updated value that B had just written during that very same frame. To ensure a signal travels strictly one step per frame, every update must read from the exact same snapshot of the previous frame.

<span id="which-moment-does-an-object-read" aria-hidden="true"></span>

## Defining a Shared Read Moment Within a Frame

Double buffering is just as relevant to gameplay interactions as it is to rendering graphics. In Nystrom’s character interaction example, a similar issue arises when one character reads a state that another character wrote earlier in the same frame, causing the outcome to depend on the order in which objects are updated. [Relevant passages in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/double-buffer.markdown#L287-L424) Whenever a game intends for every actor to react to the previous frame's state, the update loop needs to provide all objects with a single, shared moment to read from.

<span id="try-both-rules-on-three-lights" aria-hidden="true"></span>

## Testing Both Update Rules on Three Lights

To demonstrate how these two rules diverge, this archive sets up a reproducible worked example where A stays lit, B and C start off, and each light reads its neighbor to the left every frame. When the code reads from and writes directly to the original array, updating B before C turns both lights on during the first frame. Reversing the execution order to update C before B leaves only B lit at the end of that first frame.

Taking a snapshot at the start of each frame and having both lights read from that buffer changes the behavior. Regardless of whether B or C updates first, B turns on during the first frame while C remains off until the second frame. Both implementations eventually illuminate the entire row, but they enforce different rules on how soon a state change is allowed to influence another object.

![With in-place order B then C, all lamps are on in frame one. With C then B or a snapshot, only A and B are on in the first frame.](/labs/archive-figures/pattern-double-buffer-en.svg)

*Original diagram of the worked example. Gold means on. With a shared snapshot, changing the B/C update order produces the same sequence.*

<span id="who-resolves-two-writes-to-the-same-place" aria-hidden="true"></span>

## Resolving Multiple Writes Beyond the Snapshot

Establishing a stable read buffer does not prevent two separate actions from writing to the same target within a single frame. For instance, if two switches attempt to set C’s brightness simultaneously, the system still requires an explicit rule to resolve the collision—such as assigning priority to one switch, keeping the larger value, or adding the values together.

When writing tests for these interactions, it helps to track two behaviors separately: which frame each object read from, and how the program combined multiple writes targeting the same state. Double buffering cleanly enforces the read boundary, whereas deciding how concurrent writes merge remains a gameplay design choice.
