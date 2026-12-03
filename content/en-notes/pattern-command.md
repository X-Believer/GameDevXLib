---
title: A sliding piece hit a wall. Where should undo put it?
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

In his section on undo, Nystrom binds an individual move to a specific unit. A generic input command can run again and again. A move stored in history needs to remember which unit it affected, what happened to that unit, and which previous state will restore it. Both are commands, but the input binding and the historical record have different jobs and lifetimes.

## Slide a piece until the wall stops it

Start this archive’s piece at x = 2 and ask it to move three cells right. The last available cell before the wall is x = 4. Undo by subtracting three and the piece lands at x = 1. Store its actual position before execution and undo returns it to x = 2. Saving just the requested destination before executing the move also loses the origin. A record that reads “piece A, 2 → 4” tells the next undo exactly what happened.

## Make a new move after undoing

Make two legal moves, undo the second, then choose a different move from that earlier position. In a linear history, the new move discards the old redo branch. Otherwise redo can send the board into a position from a different sequence of moves. Draw the history cursor alongside the piece position during testing. The cursor shows which record undo will consume next, while the board shows what the command actually changed. If pushing a crate also moved another piece, restoring the move needs to restore that piece too.
