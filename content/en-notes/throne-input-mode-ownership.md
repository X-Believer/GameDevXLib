---
title: "The Menu Is Closed—Why Isn't the Character Receiving Input?"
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

A player selects Start on the Throne main menu, the level loads onto the screen, and yet the character stands completely still when a direction key is held down. Removing a menu widget from the viewport only takes it off screen; it does not automatically hand control back to gameplay. Before inspecting character movement bindings, check whether the mouse cursor is still visible and verify where the player controller is currently routing input. That quick check separates a routing failure from a broken movement setup.

<span id="write-switching-as-a-pair-of-operations" aria-hidden="true"></span>

## Pairing Input Mode and Cursor Switching

In Lesson 10 of *In-Game Widgets* (whose English subtitles run to 06:37, pairing input modes with cursor visibility from 03:48 to 04:59 and demonstrating the return to the level starting at 05:57), the course encapsulates state switching into Blueprint-callable functions. In the personal implementation using the Throne naming scheme, the function locates the world from `WorldContextObject` and retrieves the first player controller. On the gameplay branch, it applies `FInputModeGameOnly` and hides the cursor; on the interface branch, it applies `FInputModeUIOnly` and displays the cursor. Placing both branches in a single location allows callers opening and closing the menu to rely on one consistent rule set to regain control, since input routing still requires explicit configuration even when cursor visibility changes. [Personal Implementation · Input Mode Switching](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216)

<span id="what-might-be-missed-by-a-seemingly-successful-test" aria-hidden="true"></span>

## What a Seemingly Successful Test Misses

Clicking a button with a mouse proves that the widget received a UMG event, but it says nothing about whether character movement, camera control, or gameplay shortcuts work after the menu closes. Conversely, being able to walk around the level does not establish that a gamepad can focus the menu's first button upon opening.

Looking closely at this personal implementation, the function does not specify a target widget to focus. If a test shows that mouse clicks work while keyboard navigation fails to select items, inspect the focus target immediately after the menu opens before digging into movement bindings.

<span id="is-it-still-correct-to-switch-players" aria-hidden="true"></span>

## Does the Function Hold Up for Another Player?

To verify the flow thoroughly, run an "open, close, reopen" cycle while checking direction keys, confirmation keys, cursor visibility, and character movement at each stage.

From there, consider split-screen behavior. The course example targets single-player workflows, and the personal implementation fetches the first player controller in the world. If a second local player opens the menu in a split-screen session, the first controller returned by the function may not be the one who initiated the action. As a migration exercise built on the personal implementation, teams that need each local player to open menus independently can pass the owning player controller into the switching function as a parameter, then validate the change with the exact same interaction checks.
