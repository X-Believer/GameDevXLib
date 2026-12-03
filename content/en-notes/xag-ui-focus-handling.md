---
title: "Why can a controller change settings behind an open confirmation dialog?"
subtitle: "Complete the entire process of entering, selecting, and restoring focus with one unsaved confirmation."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 113 Confirmation Box Focus Stack Modal Controller UMG"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 113", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-113-ui-focus-handling"}]
---

Set the brightness to 60%, press return, and a message "Are you sure you want to save the changes?" appears in the center of the screen. The player tries to find the cancel button to the left, but hears another click from the sliding rod behind them. At this point, the control that actually receives input has been separated from the operation range conveyed by the screen.

## Move the focus boundary with the dialog box

In XAG 113, it is required that the focus is clearly and continuously visible. When a dialog box pops up, the focus should move to the interactive controls within the dialog box until it closes. Various effects such as stroke, background blocks, and text weights can be combined to accommodate complex backgrounds. Simply drawing a highlighted box is not enough; the input targets for the keyboard and controller must also be considered.

## Write "open" and "close" as a pair of actions

In the settings interface of this archive, remember the trigger control before opening the confirmation box, and switch the navigation range to the confirmation box. After closing it, try to revert to the original control. If the save action unexpectedly causes the setting to disappear, revert to the alternative options that are still visible within the same area. If a conflict warning is displayed on the menu, remember the return point for each level separately; otherwise, closing the second level may send the player back to the main menu.

## Let the background sliders testify for you

Display the current value next to the background slider. Continuously press the left and right keys, Tab, and direction keys within the confirmation box. Check whether the highlight is always visible, and whether the background value stays at 60%. Then try the three possible paths for closing: save, cancel, and abort. Observe which specific control the next input affects. By making this change, you can catch the double focus error where "the highlight appears first, but the actual operation comes later".
