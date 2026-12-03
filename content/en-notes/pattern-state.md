---
title: "How can a character run and aim without a separate state for every combination?"
subtitle: "Two state axes can evolve independently; the priority of who consumes the same button still needs to be defined clearly."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "State Machine, Parallel States, Input Consumption, State Pattern"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Concurrent State Machines", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492"}]
---

## There are two independent issues, so let's keep them separate for now.

If both running and standing allow the possession of different equipment, recording all combinations with an enumeration would quickly lead to repetitive logic such as "running with a bow" or "standing with a bow". Nystrom discussed the use of multiple state machines, each handling its own associated actions, and specifically mentioned that in some cases, one of them needs to consume input. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492)

## A single button may have different meanings on both sides

A character is moving and opening the equipment menu. The direction keys can be used to move the character as well as to change menu options. By directly passing input to two state machines, players can select items while moving down the platform. The example provided here suggests that when the menu is open, navigation input is received first, and only inputs that have not been consumed are processed by the movement system. This priority order may not be applicable to all games; the key point is that the same action can be traced in the log with a unique consumption result.

## Perform a small audit using state combinations

List four combinations: "ground or in the air" and "unarmed or holding objects". For each combination, perform the actions of jumping, switching equipment, and opening the menu once. If there is any repetition in playback or charge reduction that occurs only in certain combinations, it indicates that both systems responded to the same input. If a combination is not allowed at all, it should be stopped before transitioning to avoid transferring the correction work to the animation or UI.
