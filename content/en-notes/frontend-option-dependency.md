---
title: "How does the resolution setting know to disable itself in borderless mode?"
subtitle: "Trace a window-mode update through dependency reevaluation to see why asking whether an option is editable can change the setting itself."
kind: "课程对读"
group: "FrontendUI · 视频设置"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Window Mode, Resolution, EditCondition Dependency, Default Value, User Settings"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Configure borderless conditions and dependencies", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303"}, {"label": "Dependency Monitoring and Conditional Evaluation", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59"}, {"label": "Row control re-evaluation", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

Assuming the player is viewing a resolution and then switches to full screen without borders, there are three questions that the interface needs to answer before the next action: can editing be done now, why is it restricted, and what should the underlying resolution be. If these three issues are all hidden within the "whether the dropdown menu is clickable" feature, it becomes difficult to pinpoint the issue when the menu is reopened.

## Dependency determines when recalculations are needed, while conditions determine the answers.

When registering settings, the resolution object retains its dependence on the window mode and records the applicable conditions. A borderless layout comes with mandatory resolutions for interpreting text and selecting items. The base class subscribes to changes in upstream data, and row controls recheck their editable status when the bound data changes or dependencies are updated. Forgetting to establish dependencies while only adding validation functions can result in the menu reopening when it should be responsive, or the menu being sluggish when it is open. [Configure borderless conditions and dependencies](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303) [Dependency Monitoring and Conditional Evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59) [Row control re-evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103)

The editability check will skip invalid and satisfied conditions, collect reasons for failure conditions, and may also call forced value setters. For developers, this means that seeing a write configuration does not necessarily mean that the player has made a change. When the state is restored to editable, it is necessary to check whether the player's last selected resolution can be recovered; the restoration operation is not automatically derived from this rule. [Dependency Monitoring and Conditional Evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59)

## Observe a one-way switch

In a build that supports window-mode changes, start at a low resolution. Record the actual setting, dropdown state and reason text before entering borderless mode, while in that mode and after switching back. If the control changes state but its value stays the same, inspect forced-value handling. If neither changes until the menu reopens, check the dependency binding first. These three readings provide more evidence than “the control turned gray.”

## read position

Chapter 07 covers window-mode conditions in Lesson 014 at 05:01, dependencies in Lesson 015 at 02:31 and the UI refresh in Lesson 016 at 03:08. The source is pinned to 26541ff in Shuyang Xing's learning repository.
