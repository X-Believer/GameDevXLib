---
title: "Why Can the Controller Still Change Background Settings After a Confirmation Dialog Pops Up?"
subtitle: "Complete the entire process of entering, selecting, and restoring focus with one unsaved confirmation."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 113 Confirmation Box Focus Stack Modal Controller UMG"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 113", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-113-ui-focus-handling"}]
---

Imagine adjusting the brightness to 60% in a game's settings menu and pressing the return button, triggering a confirmation dialog in the center of the screen asking, "Are you sure you want to save the changes?" The player pushes left on the controller to reach the cancel button, only to hear another adjustment click from the brightness slider behind the prompt. When this happens, the control actually receiving input has become separated from the active operation range conveyed on screen.

<span id="move-the-focus-boundary-with-the-dialog-box" aria-hidden="true"></span>

## Move the Focus Boundary Along with the Dialog Box

XAG 113 requires focus to have a clear and continuously visible indicator. When a dialog box pops up, focus must shift to the interactive controls inside that dialog and remain trapped there until the dialog closes. Developers can combine visual cues such as strokes, background blocks, and font weights so the indicator stands out against complex game backgrounds. However, simply drawing a highlight box on screen is not enough—the actual input targets for both the keyboard and the controller must move along with it.

<span id="write-open-and-close-as-a-pair-of-actions" aria-hidden="true"></span>

## Treat Opening and Closing as a Paired Action

To prevent background leakage, the settings interface in this archive treats opening and closing a modal as a paired operation. Before opening the confirmation box, the system records the triggering control and restricts the navigation scope strictly to the confirmation box. Once the dialog closes, the system attempts to restore focus back to that original control.

Two edge cases require careful handling during this restoration process:

* If the save action unexpectedly causes the original setting row to disappear from the menu, focus should fall back to an alternative option that remains clearly visible within the same area.
* If the menu can trigger a second-level popup—such as a keybinding conflict warning—each layer must store its own return point independently. Otherwise, closing the second-level prompt may lose track of the previous state and send the player all the way back to the main menu.

<span id="let-the-background-sliders-testify-for-you" aria-hidden="true"></span>

## Let the Background Slider Testify During Verification

A background slider can serve as a direct diagnostic tool for catching focus leaks. Display the current numerical value right next to the background slider, open the confirmation box, and continuously press the left and right keys, Tab, and controller directional keys to test the boundaries.

> Test three outcomes separately. Save commits the pending changes. Discard reverts to the previous values. Cancel dismisses the confirmation while keeping the pending 60% value in the settings menu for further editing.

During this test, verify two things: first, that the highlight inside the confirmation box remains continuously visible, and second, that the background slider's value stays locked at 60%. Afterward, test all three closing paths—save, cancel, and abort—and observe which specific control receives the very next input after the dialog closes. Tracking this concrete numerical state makes it much easier to catch the "double focus" bug, where the visual highlight moves ahead while actual input operations lag behind.
