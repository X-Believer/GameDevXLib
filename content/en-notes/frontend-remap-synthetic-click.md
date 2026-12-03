---
title: "Why does a gamepad's confirm button register as a left click when rebinding controls?"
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

Players are binding controller buttons, and the result list shows "left mouse button." In the multi-input device UI, this record may come from the click synthesized by the controller confirmation action. Epic's input guide tracks the path of the simulated cursor and Slate preprocessor, which helps understand the special cases in the course. [Epic · CommonUI Input Technology Guide](https://dev.epicgames.com/documentation/unreal-engine/commonui-input-technical-guide-for-unreal-engine)

## Which events does this interface currently handle?

The dialog registers its input preprocessor on activation and removes it on deactivation. Key-down and mouse-down events go to the same handler and are marked handled, preventing a single input from also triggering the menu underneath. Escape is processed as cancellation first. If the target device and current device are both controllers but the event is a left mouse click, the code recovers the controller key from Common Input's default click action. Other inputs must also satisfy the device checks before the result is broadcast. [Key events and recovering the controller confirm key](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L28-L83) · [Registering and removing the input preprocessor](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L96-L137)

Both the "effective" and "cancel" paths ultimately queue up in a one-time ticker. When it's time for this callback, first notify the business, then deactivate the window, and finally return false to stop the repeated execution. This allows the current input event to be processed completely. To troubleshoot the issue of "menu not responding after key change," in addition to checking the newly bound settings, it is also necessary to confirm that the preprocessor has indeed exited with the window. [Delayed notification and window closing](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/Widget_KeyRemapScreen.cpp#L139-L171)

## Three inputs are enough to narrow down the scope

Open the controller's key change box and test the confirm button, Escape, and the actual left mouse button. Record the original key, current device type, target device type, final key used, or the reason for cancellation. Then close the window and test navigating the regular menu once more. The first four items are used for verification and categorization, while the last step is specifically to detect any remnants of the capture device; both types of issues may manifest as "key not responding" on the screen.

## read position

Chapter 08 covers the input preprocessor in Lesson 017 at 07:28, key filtering in Lesson 019 at 04:04 and exit handling in Lesson 021 at 02:45. The source is pinned to 26541ff in Shuyang Xing's learning repository.
