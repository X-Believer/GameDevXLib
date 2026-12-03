---
title: "When the asset list is filtered, which checked items should still count?"
subtitle: "Trace the Slate list's source data, generated row widgets and selection set to establish exactly what Select All covers."
kind: "课程对读"
group: "ExtendEditor · 资产管理"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "SListView Slate Virtual Listings Selection Set Filtering Refreshing Editor Tools"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Creating List Items and Checkboxes", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191"}, {"label": "Select All and Checkbox Collection", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342"}, {"label": "Switching Filter Conditions and Rebuilding", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

There are three types of "selection" in the tool: the directories selected by the content browser, the assets listed after filtering, and the options actually selected by the user. When performing batch operations, only three results are displayed on the screen, yet the system still remembers the fifty objects from the previous page, which can lead to very unexpected results.

## Which states were discarded during the list refresh?

This implementation retains the complete asset array, and the filtered results are written into the display array. When switching modes, the results are recalculated from the complete array. Therefore, switching from "unused" to "same name" does not limit the second search to a subset of the first search. Subsequently, refreshing the list will clear the pending assets and the checkbox cache, and trigger the reconstruction of the list. This is also why switching filters cancels any previously selected items. [Switching Filter Conditions and Rebuilding](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449)

Each generated row creates and caches its checkbox. A change in checked state updates the collection of selected assets. Select All iterates the cached checkboxes. With thousands of items, the number of generated rows can differ from the number of matching records, so record both counts. If Select All should include every filtered result, build the selected asset set from the display array first. Each row can then look up its own asset to determine its checked state. [Creating rows and checkboxes](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191) · [Select All and the selected set](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342)

## Verifying the operation range using a read-only counter

In a test list that can scroll through multiple screens, record the length of the display array, the cache length of the checkboxes, and the length of the selected sets. First, select all items, then scroll to the end to view the newly displayed rows. Finally, switch the filtering option and read the three sets of counts. Just by observing the candidate list, you can verify the interaction; there is no need to actually delete any assets throughout the process.

## read position

Chapter 04 covers SListView in Lesson 010 at 03:25, refreshing the list in Lesson 015 at 04:48 and filtering it in Lesson 020 at 05:10. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
