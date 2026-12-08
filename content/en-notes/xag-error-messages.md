---
title: "Which Save Gets Overwritten? Give Players a Real Check in the Confirmation Dialog"
subtitle: "Using the time, location, and operation results of the save file, determine whether a warning supports correction."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 115 Error Message: Save File Overwrite, Undo, Confirm Keyboard Input"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 115", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages"}]
---

When a player presses "Overwrite" and sees only "Are you sure?", the prompt stops accidental taps but fails to show whether they picked a twenty-hour main save file or a temporary file created just moments ago.

<span id="errors-should-be-located-where-players-can-correct-them" aria-hidden="true"></span>

## Keep Review and Correction Close to Where Changes Happen

XAG 115 groups in-place error notifications together with chances to review or correct stored data before modifying or deleting it, illustrating the point with examples covering unapplied settings, store transactions, and resets. Where double confirmation is needed, the guide also notes providing alternatives without requiring long presses, focusing on whether players can clearly see what will change and whether a way back exists.

<span id="display-the-necessary-information-before-covering" aria-hidden="true"></span>

## Show Decision Details Before Overwriting and Keep Failures Local

In this archive's example, the pop-up window presents the target slot's location, play duration, and last saved time, and states which progress will replace it, keeping the original selected item when returning. If saving fails, the error stays right beside that slot while preserving the current game state, whereas a brief "Operation failed" message in the corner leaves players guessing whether to pick another slot or restart the game.

<span id="test-starting-from-two-similar-save-files" aria-hidden="true"></span>

## Test Confirmation and Retry Flows With Two Similar Saves

Start a test with two slots that share the same name but differ in duration, deliberately pick the wrong one, spot the difference inside the confirmation box, cancel, and then overwrite the intended target. Also check whether verification works with the keyboard alone and whether retries after a failure still point to the same slot; actual data persistence requires separate verification, as this UI test checks whether players have enough information to catch mistakes before submitting.
