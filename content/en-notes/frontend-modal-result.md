---
title: "Why Do Two Buttons Both Labeled OK Return Different Results?"
subtitle: "Distinguish notification, confirmation and cancellation, and clear click listeners left behind by a reusable dialog."
kind: "课程对读"
group: "FrontendUI · 确认弹窗"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "CommonUI Modal: OK Confirmed, Closed. Callback, Focus, Dynamic Button"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Meaning of buttons for three types of pop-ups", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65"}, {"label": "Clear button and send results", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100"}, {"label": "Initial Focus Selection", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

In game pop-ups, a button labeled "OK" can appear in a "Download completed" notification as well as in a "Do you want to discard the unsaved configurations" confirmation prompt. The former needs to record that the player has read it, whereas the latter triggers a data change; letting business code decide based on button text means language switching or minor wording tweaks can alter behavior.

<span id="design-outcomes-from-operational-intentions" aria-hidden="true"></span>

## Aligning Result Enumerations With Operational Intent

A cleaner approach stores display text and result enumerations separately so return values reflect operational intent rather than surface labels. A single-button prompt can configure OK as `Closed`, Yes/No can return `Confirmed` and `Canceled` respectively, and OK in OK/Cancel can return `Confirmed`. When consuming pop-up results, only the confirmation branch can submit changes, while closing a notification only advances the prompt queue. [Meaning of buttons for three types of pop-ups](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65)

<span id="acceptance-criteria-for-a-controller" aria-hidden="true"></span>

## Lifecycle Ordering and Controller Verification Steps

On initialization, the dialog clears old button-click listeners first and then creates buttons from the current information object. When a click occurs, it calls the business callback before deactivating the current dialog; if that callback immediately pushes another dialog, this ordering helps clarify which window is exiting in a focus log. [Cleaning up buttons and sending a result](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100) In addition, when the project is still finding a default focus and tries to place focus on the last button, button ordering can change what a controller user confirms first. [Choosing initial focus](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112)

To verify this behavior, display a simple notification, then a discard-modifications confirmation, and then another notification, recording only the results and changed data each time. The first and last prompts should yield a close result, while the middle prompt is tested with both affirmation and cancellation so only affirmation triggers discard. Repeating the sequence with a handle and observing which button is selected when the window opens can surface both leftover listeners and misselected focus in one pass.

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

For cross-checking the lesson material, the English captions point to the information object at 03:10 in Chapter 03, Lesson 015, and popup initialization at 05:29 in Lesson 016. The source code is pinned to commit `26541ff` in Shuyang Xing's learning repository.
