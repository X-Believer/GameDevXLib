---
title: "Can Assets With \"No Referencers\" Be Listed Directly for Deletion?"
subtitle: "Use the Asset Registry's visibility limits to distinguish zero package referencers from runtime usage and directory exclusions."
kind: "课程对读"
group: "ExtendEditor · 资产审查"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "EditorAssetLibrary package references FindPackageReferencersForAsset Asset Registry asset auditing"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "List mode generates review candidates", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L584"}, {"label": "Directory Exclusion and Reference Check", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L123-L145"}, {"label": "The selected row is positioned in the content browser.", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L346-L350"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}, {"label": "Epic · Asset Query Package References", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/EditorScripting/Asset_1/FindPackageReferencersforAsset?application_version=5.4"}]
---

When clearing out old assets, asking who references a file is a natural starting point. Even so, a team can still reach an asset through configuration, code, or runtime input, so a raw candidate list needs a clear statement of what was checked before it is handed to the owner of that module.

<span id="what-can-zero-results-prove" aria-hidden="true"></span>
## What Zero Referencers Can—and Cannot—Establish

Imagine a cleanup filter that steps through object paths one by one and calls `FindPackageReferencersForAsset`, adding an asset to the candidate list whenever the returned list is empty. Epic documents cover soft and hard package dependencies, yet code and memory can hold other uses, and cached package dependencies can introduce false positives. Framing the finding as "this query found no referring packages" is more accurate than claiming the asset is unused across the entire project. When you select a row in the learning project, you can also locate the exact object in the Content Browser by its object path to inspect it directly. [Generating review candidates](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L584) [Locating the selected row in the Content Browser](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L346-L350) [Epic on package referencers](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/EditorScripting/Asset_1/FindPackageReferencersforAsset?application_version=5.4)

Directory filtering warrants a separate pass as well. Another batch entry point loops over Assets one by one, yet its exclusion check calls `Contains` on the entire string array to match elements that equal literals such as `Developers` verbatim. Typical elements are full resource paths, where containing a directory segment is not the same as the whole string equaling the directory name, which can miss directories the filter was meant to protect. [Directory Exclusion and Reference Check](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L123-L145)

<span id="design-a-read-only-review-report" aria-hidden="true"></span>
## Designing a Read-Only Review Report First

Before touching any deletion step, you can set up a read-only review report to make the screening transparent. Using `/Game/Developers/A/Probe` and `/Game/Props/Probe` as test paths, record the expected exclusions first; for the remaining candidates, list each object path, its reference query result, and the role of its directory. Samples configured to load by name should be reviewed by whoever owns the loading flow. That way, even if the candidate list ends up empty, the report still shows which paths were excluded and which ones were actually queried. This analysis rests on reading the source code and interface semantics, verifying the judgment without performing any deletion.

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

For cross-referencing the lessons and code state, the English captions point to unused asset filtering at 05:10 in Chapter 04, Lesson 020, and locating the result at 06:15 in Lesson 025, while the source is pinned to commit `fcda5a9` in Shuyang Xing's learning repository.
