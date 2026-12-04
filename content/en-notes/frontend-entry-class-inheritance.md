---
title: "Does every new settings item subclass need its own list-row widget?"
subtitle: "Search parent classes for a runtime row template, then check what the editor preview and controller navigation actually exercise."
kind: "课程对读"
group: "FrontendUI · 选项列表"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "ListView CommonUI Data-Driven Inheritance Mapping GameplayTab Navigation"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Select Row Type by Inheritance Chain", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23"}, {"label": "Runtime-generated and editor-verified", "url": "https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

Both volume and brightness can be represented as "text + slider". In the future, a prompt may be added for increasing brightness. Designers might simply want to change its appearance. How can both settings share a ready-made layout, while still providing dedicated views for individual settings?

In FrontendUI, a settings data object exposes a value, and a row widget displays that value and handles interaction. Suppose volume and brightness use the scalar setting’s slider, but brightness now needs a reference image. Register a dedicated row for the brightness data subclass and keep the general slider on its parent. Open the real settings screen and record the widget class selected for each value. Only brightness should use the new row. Previewing the widget Blueprint by itself never exercises the lookup from the settings object to that widget.

## The search order itself is the display rule

The mapped assets use data classes to find the corresponding row control classes. Starting from the actual type of the object, the parent class is retrieved sequentially. Once found, it is returned. This way, registering a generic scalar row can cover derived types; exclusive mappings are located closer to the root, and will take precedence over generic mappings. If no match is found after the traversal ends, an empty result is returned. This order directly explains why adding a parent class mapping resulted in several settings changing their appearance simultaneously. [Select Row Type by Inheritance Chain](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23)

At runtime, the list generates the row type selected by the lookup. Without a match it falls back to the superclass implementation, which is also the path used directly at design time. A correct editor preview therefore establishes only that the preview path can draw. A separate compile check reports a missing mapping asset. Collection headings also have their own navigation check so a controller does not leave focus on a group that cannot be edited. [Runtime generation and editor validation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41)

## Separate verification of rendering and navigation

Create three data items: a "scalar parent class", a "brightness subclass", and a "sound subclass". Only assign rows for the parent class and brightness. When entering the actual menu, the brightness should display a dedicated layout, while the sound continues to inherit the slider row. Place a collection title between them, and move it downward using the handle. This allows for separate verification of the parent class's backtracking, precise override, and non-stay titles, without needing to change the data storage method for each option.

## read position

Chapter 05, Lesson 007 covers the mapping table at 07:39. Lesson 008 creates the entries at 02:47. The source is pinned to 26541ff in Shuyang Xing's learning repository.
