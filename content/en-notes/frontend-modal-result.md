---
title: "How can two buttons labeled OK return different results?"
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

Both "Download completed" and "Do you want to discard the unsaved configurations" will display an OK button. The former requires recording that the player has read it, while the latter will trigger a data change. Let the business code decide based on the text on the button; language switching and minor wording adjustments may alter the behavior.

## Design outcomes from operational intentions

The single-button prompt configures OK as `Closed`; Yes/No returns `Confirmed` and `Canceled` respectively; OK in OK/Cancel returns `Confirmed`. The display text and enumerations are stored separately. When consuming the pop-up results, only the confirmation branch can submit changes, and closing the notification only advances the prompt queue. [Meaning of buttons for three types of pop-ups](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65)

On initialization the dialog clears old button-click listeners, then creates buttons from the current information object. A click calls the business callback before deactivating the current dialog. If that callback immediately pushes another dialog, this ordering helps explain which window is exiting in a focus log. The default-focus search also tries the last button, so button order can change what a controller user confirms first. [Cleaning up buttons and sending a result](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100) · [Choosing initial focus](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112)

## Acceptance criteria for a controller

Display a simple notification once in a row, confirm the discard of modifications once, and then display another notification. Only the results and data that have been changed should be recorded each time. The first and last times should result in a close action; the middle time should be handled with either an affirmation or a cancellation, with only the affirmation triggering the discard. Repeat the process with the handle, and observe which button is selected when the window opens. This round can also identify any remnants of old listeners and misselected focus.

## read position

Chapter 03, Lesson 015 discusses the information object at 03:10. Lesson 016 initializes the popup at 05:29. The source is pinned to 26541ff in Shuyang Xing's learning repository.
