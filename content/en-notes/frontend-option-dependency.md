---
title: "How Does the Resolution Row Know to Turn Gray After Switching to Borderless?"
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

Suppose a player is looking at a resolution option, starts from a lower resolution, and then switches to borderless full screen. Before the next action, the UI needs to answer three questions at once: whether editing is allowed now, why it is restricted, and what the underlying resolution should be. Bundling all three into "whether the dropdown is clickable" makes it hard to track down bugs where updates only appear after reopening the menu.

<span id="dependency-determines-when-recalculations-are-needed-while-conditions-determine-the-answers" aria-hidden="true"></span>

## Dependencies Trigger Checks, Conditions Set the Outcome

When a resolution setting is registered, the resolution object keeps track of its window-mode dependency and registers the applicable conditions. [Configure borderless conditions and dependencies](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303) A borderless restriction pairs explanatory text with a forced resolution for item selection. The base class subscribes to upstream data changes, and row controls re-run the editability check when bound data changes or when a dependency notifies them. [Dependency Monitoring and Conditional Evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59) Adding a condition check without wiring up the dependency can leave the menu sluggish while open even though reopening it shows the expected state. [Row control re-evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103)

> For a borderless window, the pinned code sets the forced value to `GetMaxSupportedResolution()`. The row checks editability on initial binding and rechecks it when a dependency changes. Its generic own-data-change callback is empty in this commit.

During the editability check, invalid and already-satisfied conditions are skipped, reasons from failed conditions are collected, and a forced-value setter may be called. For someone debugging, seeing a config write does not automatically mean a player just made a manual change. Once restrictions clear and the row becomes editable again, whether the player's previous manual resolution comes back is a separate check, since restoration is not automatically derived from this rule. [Dependency Monitoring and Conditional Evaluation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59)

<span id="observe-a-one-way-switch" aria-hidden="true"></span>

## Observe a Round-Trip Switch and Pin the Reference

In a build that supports window-mode switching, start at a low resolution and record the actual setting value, dropdown state, and reason text across three points: before entering borderless mode, inside borderless mode, and after switching back. If state changes while the value stays put, inspect forced-value handling; if all three wait until the menu reopens, check dependency binding first. Recording those three readings separately gives clearer diagnostic signal than noting only that "the control turned gray."

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Commit Anchor

In the English captions, window-mode conditions appear in Chapter 07, Lesson 014 at 05:01, dependencies in Lesson 015 at 02:31, and UI refresh in Lesson 016 at 03:08. The source reference is pinned to commit `26541ff` in Shuyang Xing's learning repository.
