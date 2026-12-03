---
title: "The menu is closed. Why is character input still blocked?"
subtitle: "Compare Throne's two input modes and independently check event routing, cursor visibility and the player receiving input."
kind: "课程对读"
group: "Throne · In-Game Widgets"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Throne UMG Input Mode: PlayerController, UIOnly, GameOnly; Keyboard Focus, Mouse"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation · Input Mode Switching", "url": "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/GAS_Learning_Throne/commit/e655845e94a4184b0bf5b14c79f7b7d6944f8ad8"}]
---

Click "Start" in the menu, and a new level is displayed. However, the character does not respond to the direction keys. At this point, three questions can be observed separately: whether the menu is still visible, whether the cursor is displayed, and who will receive the input. The control disappears from the viewport, answering only the first question.

## Write switching as a pair of operations

The course encapsulates the switching into functions for blueprint invocation. The personal implementation involves finding the world from the WorldContextObject and selecting the first player controller. The game mode is set to FInputModeGameOnly, and the cursor is hidden. The interface mode is set to FInputModeUIOnly, and the cursor is displayed. Both actions are placed in the same location, so the caller of the menu opening and closing functions can use the same set of rules to regain control. When the visibility of the cursor changes, the input routing still needs to be explicitly configured. [Personal Implementation · Input Mode Switching](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216)

## What might be missed by a seemingly successful test?

A mouse click proves that the button received a UMG event. It says nothing about whether movement, camera control or shortcuts work after the menu closes. Conversely, walking around the level does not establish that a controller can focus the menu's first button. This function does not specify a widget to focus. If the mouse works but keyboard navigation does not, inspect the focus target immediately after opening the menu before examining movement bindings.

## Is it still correct to switch players?

First, perform the "open, close, reopen" process to check the direction keys, confirmation keys, cursor, and character movement. Then consider multi-screen functionality: if the menu is opened by a second player, does the first controller returned by the function correspond to the person who initiated the operation? If your requirement is for each local player to open the menu independently, you can pass the player's controller as a parameter, and use the same set of interactions for verification. This is a migration exercise based on personal implementation, and the course example is designed for single-player processes.

In In-Game Widgets, Lesson 10 pairs the two input modes with cursor settings from 03:48 to 04:59. The return-to-level demonstration starts at 05:57, and the English subtitles run through 06:37. The personal implementation uses the Throne naming scheme.
