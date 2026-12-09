---
title: "Why Command Pattern Undo Must Record Actual State"
subtitle: A board with one obstacle separates the player’s movement request from the actual destination and the history needed to undo it.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: command pattern, undo, redo, turns, board game
status: 公开章节选段与实例推演
sources:
- label: Robert Nystrom · Undo and Redo
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/command.markdown#L251-L349
---

## A keypress and an executed move have different lifetimes

When implementing the Command Pattern in game development, it is easy to conflate input mapping with history undo. As Nystrom illustrates using unit movement, command objects actually have two distinct lifetimes. Key bindings can repeatedly invoke reusable command objects—such as a generic move command—whereas a specific move pushed into the undo history must be bound to the particular unit and the exact old state required for restoration. By recording the original position right before execution, the history log allows the program to roll back the state that was actually modified.



## Slide a piece until the wall stops it

Relying on the requested delta instead of recording the pre-execution state breaks down as soon as obstacles intervene. Consider a single-axis walkthrough: piece A starts at x-coordinate 2 and requests a move of 3 tiles to the right, but an obstacle stops it at x-coordinate 4. The history table records piece A, the old position 2, and the post-execution position 4. If the undo logic mechanically subtracts the requested 3 tiles from the current position, piece A lands at x-coordinate 1. The flaw here is not that coordinate 1 hits a wall, but simply that it fails to return to 2; nor can the initial value be deduced solely from storing the resulting destination 4. A proper undo must restore the recorded old position 2. By the same token, if a box-pushing command affects multiple pieces, it must capture and restore all related states that were actually altered during its execution.



## Make a new move after undoing

Managing undo and redo pointers also depends on maintaining this sequence of actual states linearly. Consider a standard linear history case: the player makes two legal moves, triggers one undo, and then executes a different move from that reverted state. As we observe both the history cursor and the board positions, the new command overwrites and replaces the original redo branch that existed past the cursor, as this linear history does not support multi-branch recovery. Keeping the cursor tightly coupled with verified pre-action states ensures that every step backward or forward accurately reflects the true state of the board.
