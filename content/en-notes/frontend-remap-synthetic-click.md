---
title: "Why Does a Controller Confirm Key Turn Into Left Mouse Button in a Rebinding Window?"
subtitle: "Follow the complete input path through Slate capture, CommonUI's synthetic click and the one-shot exit callback."
kind: "课程对读"
group: "FrontendUI · 重绑输入"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "CommonUI Slate InputPreProcessor, Virtual Cursor, Key Remapping for Gamepad, Ticker"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Key Events and Handheld Confirmation Keys Restoration", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L28-L83"}, {"label": "Captcher Registration and Removal", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L96-L137"}, {"label": "Delayed notification and window closing", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L139-L171"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}, {"label": "Epic · CommonUI Input Technology Guide", "url": "https://dev.epicgames.com/documentation/unreal-engine/commonui-input-technical-guide-for-unreal-engine"}]
---

Picture binding a controller button in a key-rebinding dialog and seeing "left mouse button" appear in the resulting list. In a multi-input UI, that entry can come from a click synthesized by the controller confirmation action rather than a straightforward misread of raw hardware. Reading Epic's input documentation on simulated cursors and Slate input preprocessors helps clarify why the course adds special handling here. [Epic · CommonUI Input Technology Guide](https://dev.epicgames.com/documentation/unreal-engine/commonui-input-technical-guide-for-unreal-engine)

<span id="which-events-does-this-interface-currently-handle" aria-hidden="true"></span>
## Input Capture, Left-Click Recovery, and Device Checks

The dialog registers an input preprocessor when activated and removes it when deactivated. While active, captured key-down and mouse-down events route to a single handler and return as handled so one press does not also fire commands on the menu underneath. Escape is evaluated as cancellation first. When both the target device and current device are controllers yet the incoming event is a left mouse click, the implementation retrieves the controller key from Common Input's default click action; other inputs must still pass target- and current-device checks before the result is broadcast. [Key events and recovering the controller confirm key](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L28-L83) · [Registering and removing the input preprocessor](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L96-L137)

<span id="three-inputs-are-enough-to-narrow-down-the-scope" aria-hidden="true"></span>
## One-Shot Ticker Teardown and Three-Input Triage

Both the valid-binding path and the cancellation path enqueue a one-time ticker. When that callback runs, it notifies gameplay or business logic first, deactivates the window next, and returns `false` to stop further ticks so the active input event can finish cleanly. If a menu stops responding after rebinding, check the new binding, and also verify that the preprocessor exited with the window. [Delayed notification and window closing](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L139-L171)

To narrow down what is happening, open the controller rebinding box and test the confirm button, Escape, and an actual left mouse click. Log the raw key, current device type, target device type, and either the final key or the cancellation reason, then close the window and test normal menu navigation. The first four fields check classification and special cases, while the closing check targets lingering capture state—both issues can look like "key not responding" on screen.

<span id="read-position" aria-hidden="true"></span>
## Course Timestamps and Source Reference

In the English captions, the preprocessor is covered in Chapter 08, Lesson 017 at 07:28, key filtering in Lesson 019 at 04:04, and exit handling in Lesson 021 at 02:45. The source reference is pinned to commit `26541ff` in Shuyang Xing's learning repository.
