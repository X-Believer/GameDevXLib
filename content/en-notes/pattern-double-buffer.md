---
title: Why can a row of lights turn on in one frame or in two?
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

Three lights sit in a row. A starts lit, B reads A, and C reads B. If all three are already on at the end of the first frame, check whether C read the value B had just written. If the signal should travel one place per frame, each update needs to read from the same snapshot of the previous frame.

## Which moment does an object read?

Double buffering applies to interactions as well as to drawing. In Nystrom’s example, one character can see a state another character wrote earlier in the same frame. Reversing the order of their updates can therefore change what happens. If the game is meant to have everyone act on the previous frame, give every object the same moment to read from. [Relevant passages in the manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/double-buffer.markdown#L287-L424)

## Try both rules on three lights

In this archive’s example, A stays lit, B reads A each frame, and C reads B. Start with B and C off. When both read and write the original array, updating B before C lights both on the first frame. Switch the order to C then B and only B lights on that frame. Now take a snapshot at the beginning of each frame and have both lights read from it. In either order, B lights on the first frame and C on the second. Both implementations eventually light the whole row. Their difference is how soon a change is allowed to influence another object.

![With in-place order B then C, all lamps are on in frame one. With C then B or a snapshot, only A and B are on in the first frame.](/labs/archive-figures/pattern-double-buffer-en.svg)

*Original diagram of the worked example. Gold means on. With a shared snapshot, changing the B/C update order produces the same sequence.*

## Who resolves two writes to the same place?

A stable read buffer still allows two actions to write to one target. If two switches set C’s brightness, someone must decide whether one takes priority, the larger value wins, or the values add. A test can record two things separately: which frame each object read, and how the program combined writes to the same target. Double buffering establishes the read boundary. The rule for combining writes is a gameplay choice.
