---
title: "An editor menu item works but its icon is missing. Where do you look first?"
subtitle: "Match the plugin resource directory, Slate style set and key referenced by the menu item."
kind: "课程对读"
group: "ExtendEditor · 插件样式"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "Slate FSlateStyleSet FSlateImageBrush Resource Directory Menu Icons Plugin Lifecycle"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Style Resources and Naming Keys", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L29-L58"}, {"label": "Style Set Registration and Deregistration", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L8-L26"}, {"label": "Module Startup and Shutdown", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49"}, {"label": "Content Browser Menu Reference", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L80-L103"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

The text and commands on the custom menu items are correct, but the icons on the left are empty. The fact that the actions can be executed indicates that the menu delegation is valid. Slate's process of finding images involves the plugin's resource directory, style registry, as well as the style name and resource key specified in the menu declaration.

## Backtrack from the display to the disk

The plugin finds Resources under its base directory and creates a nominal 16×16 image brush for the PNG. It registers the brush under a named style set. Menu items use the style-set name and key instead of embedding an absolute path, so the plugin can move between installations. First compare the two strings, then verify the PNG's actual name and relative location in the plugin package. Changing the 16×16 draw size cannot fix a misspelled key. [Style resources and named keys](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L29-L58) · [Content Browser menu reference](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L80-L103)

When a module starts, it first establishes and registers styles, followed by initializing the menu. When shutting down, the module cancels the styles and releases any shared pointers it holds. Style creation involves validation checks, but the registration call is performed outside of these checks. If it is allowed for tools to "refresh styles" multiple times during operation, it is necessary to clarify how to handle repeated registrations and old styles. [Style Set Registration and Deregistration](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L8-L26) [Module Startup and Shutdown](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49)

## Three observations for minimizing problems

If all icons disappear, first check the plugin resource root and style set registrations. If only one icon disappears, prioritize checking the key name and file of that item. If the editor runs normally but the icons are missing after being distributed to colleagues, directly check whether the package retains images under the Resources folder, to avoid mistakenly considering existing files on the local machine as part of the plugin content.

## read position

Chapter 05, Lesson 004 registers the style at 05:08. Lesson 005 references the menu icon at 02:46. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
