---
title: "Which save will be overwritten? Designing a confirmation players can check"
subtitle: "Using the time, location, and operation results of the save file, determine whether a warning supports correction."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 115 Error Message: Save File Overwrite, Undo, Confirm Keyboard Input"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 115", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages"}]
---

The player presses 'Overwrite' and sees a pop-up window with only 'Are you sure?'. This message prevents accidental operations, but it does not inform the player whether they have chosen to overwrite the twenty-hour main save file or a temporary file that has just been created.

## Errors should be located where players can correct them.

XAG 115 discusses the implementation of error notifications in place, as well as opportunities for review or correction before modifying or deleting stored data. It also provides examples of setting things to "not applied," handling store transactions, and resetting settings. For operations that require double confirmation, the guide suggests alternative methods without the need for long presses. Key design considerations include whether players can clearly see what needs to be changed and whether there is a way to revert the changes if necessary.

## Display the necessary information before covering

In this example of this archive, a pop-up window displays the location of the target slot, the game duration, and the last saved time. It also specifies which progress will be used to replace the current state. The original selected item is maintained upon returning. If the save operation fails, an error will be displayed next to the slot, along with the current game state. Only a message "Operation failed" will appear in the corner, making it difficult for players to determine whether they should choose another slot or restart the game.

## Test starting from two similar save files

Create two slots with the same name but different durations. Deliberately select the wrong one. The tester should enter a confirmation box to identify the difference, then cancel and overwrite the correct target. Check whether the verification can be completed solely using the keyboard, and whether the same slot is still pointed to during retries if there are failures. The real data persistence requires separate verification. This interface test assesses whether the player has sufficient information to correct errors before submitting.
