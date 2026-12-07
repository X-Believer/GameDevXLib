---
title: "Frontend UI | CommonUI Page Stacks and Settings System"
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

When a player opens the settings menu, modals and standard screens enter their respective stacks, and switching to borderless display mode immediately updates whether the resolution control can be edited. In this UE 5.6 front-end course project, the architecture ties on-demand widget loading directly into rule-driven setting states.

<span id="loading-a-screen-and-updating-its-controls" aria-hidden="true"></span>

## Tag-Routed Loading and Rule-Driven Settings

To open a screen on demand, the UI subsystem takes a soft widget class reference alongside a Gameplay Tag identifying the destination stack. Once asynchronous loading finishes, the subsystem locates the matching CommonUI stack and triggers callbacks both before and after the widget is pushed. Splitting these hooks allows the caller to populate modal content before the widget appears on screen, then handle post-display logic afterward.

On the settings side, edit conditions and cross-option dependencies live inside the settings data objects rather than the widget layer. Switching the display mode to borderless, for instance, disables manual resolution selection and supplies a forced display value. Because the data layer encapsulates these rules, the UI can reuse the exact same setting control widget across options with different behavioral constraints.



## Résumé Highlights

For technical portfolios or résumés, the work from this project translates into two core engineering takeaways:

* Built tag-routed UI stacks in UE 5.6 C++ with CommonUI and UMG, including asynchronous soft class loading and modal callbacks.
* Modeled graphics settings with data objects that express dependencies and control availability, including display mode and resolution.
