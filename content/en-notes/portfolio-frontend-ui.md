---
title: "Frontend UI | CommonUI stacks and game settings"
subtitle: "Load menus and modals on demand, and model dependencies such as display mode and resolution in settings data."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["Learning_FrontendUI","UE 5.6","C++","CommonUI","UMG","Gameplay Tags","soft references","asynchronous asset loading","dependencies"]
sources: [{"label":"Learning_FrontendUI","url":"https://github.com/X-Believer/Learning_FrontendUI"},{"label":"Soft reference loading and stack insertion","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61"},{"label":"Gameplay-tag routing to CommonUI stacks","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21"},{"label":"Display mode and resolution dependency","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303"}]
related: ["shuyang-projects","frontend-async-widget-stack","frontend-option-dependency","frontend-remap-synthetic-click"]
---

In this UE 5.6 front-end course project, the settings screen can load on demand. Modals and normal menus use separate stacks, and changing to borderless mode updates whether the resolution setting can be edited.

## Loading a screen and updating its controls

The UI subsystem accepts a soft widget class and a Gameplay Tag for the destination stack. Once loading completes, it locates the CommonUI stack and calls back before and after insertion. That gives the caller a chance to set up modal content before the screen appears. Settings data objects also store edit conditions and dependencies. For example, borderless mode disables manual resolution selection and supplies a forced display value, allowing the same control to be reused across settings with different rules.

## Résumé highlights

- Built tag-routed UI stacks in UE 5.6 C++ with CommonUI and UMG, including asynchronous soft class loading and modal callbacks.
- Modeled graphics settings with data objects that express dependencies and control availability, including display mode and resolution.
