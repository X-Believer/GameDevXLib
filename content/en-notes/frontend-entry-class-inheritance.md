---
title: "Do You Need a New List Row When Adding a Settings Subclass?"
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

In a game settings menu, volume and brightness often start out sharing the same label-and-slider row layout. When a new requirement asks for a calibration image on the brightness setting while volume keeps its existing layout, you do not need to rebuild rows for every setting. Instead, you can register a dedicated row widget for the brightness data subclass and leave the generic slider mapped to the scalar base class, then open the actual menu to inspect which row widget each data object resolves to.

<span id="the-search-order-itself-is-the-display-rule" aria-hidden="true"></span>

## The Lookup Order Defines the Display Rule

The mapping asset resolves row widget classes from settings data classes. Starting at the runtime type of the data object, it walks up the inheritance hierarchy step by step through each superclass and returns the first match it finds. Because of this traversal order, registering a generic scalar row on the base class automatically covers derived setting types, while a subclass-specific mapping sits closer to the starting type and takes precedence over the generic fallback. If the lookup reaches the end of the hierarchy without a match, it returns an empty result. This behavior also explains why adding a single mapping on a parent class can cause multiple settings to change their appearance at once. [Select Row Type by Inheritance Chain](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23)

At runtime, the list instantiates whichever row class the lookup returns. When no match is found, it falls back to the superclass implementation—the same path used directly at design time. Seeing a valid preview in the editor therefore proves only that the default preview path can draw, not that the runtime mapping is wired up. To catch omissions early, the project uses a separate compile check that reports an error if the mapping asset is left unassigned. Collection headings also rely on their own navigation check so a controller does not leave focus stranded on a non-editable group header. [Runtime generation and editor validation](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41)

<span id="separate-verification-of-rendering-and-navigation" aria-hidden="true"></span>

## Verifying Rendering and Navigation Separately

To verify both behaviors without changing how each option stores its underlying data, set up three test entries: a scalar parent class, a brightness subclass, and a sound subclass, assigning row widgets only to the parent class and the brightness subclass. When you open the live menu, brightness should render with its dedicated calibration layout, while sound inherits the slider row from the parent class.

Next, place a collection heading between these entries and move focus downward with a controller. This setup lets you confirm superclass fallback, exact subclass overrides, and focus skipping on non-editable headings in a single pass.

<span id="read-position" aria-hidden="true"></span>

## Source and Lesson Reference Points

To cross-check the implementation against the reference material, see the English subtitles in Chapter 05, Lesson 007 at 07:39 for the mapping table, and Chapter 05, Lesson 008 at 02:47 for entry creation. The corresponding source code is pinned to commit `26541ff` in Shuyang Xing's learning repository.
