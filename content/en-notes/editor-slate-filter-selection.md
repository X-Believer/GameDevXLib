---
title: "Do Previous Selections Still Count After Changing Asset Filters?"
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

In an editor tool, three kinds of "selection" can easily be confused: the directories selected in the content browser, the assets shown in the filtered list, and the candidate items the user actually checks. During a batch operation, if only three items appear on screen while fifty objects from the previous state remain tracked internally, the resulting scope can be surprising.

<span id="which-states-were-discarded-during-the-list-refresh" aria-hidden="true"></span>
## Filter Recalculation and Refresh Cleanup: Why Checks Reset

This implementation keeps the full asset array and writes filtered results into the display array. Switching filter modes recalculates from the full asset array, so moving from "unused" to "same name" does not restrict the second search to a subset of the first.

A subsequent list refresh clears pending assets and the checkbox cache, then triggers list reconstruction. That cleanup and rebuild sequence is why switching filters clears existing selections. [Switching Filter Conditions and Rebuilding](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449)

## Checkbox Cache and Select-All Scope: Generated Rows vs. Filtered Matches

Each generated row creates and caches a checkbox, mapping check-state changes back to the selected asset collection, while "Select All" iterates over cached checkboxes. With thousands of items, the rows generated so far can differ from the total filtered matches, so both counts should be recorded separately [Creating rows and checkboxes](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191) ·. [Select All and the selected set](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342)

If product requirements define "Select All" as selecting every filtered result, a safer approach is to build the selected asset set from the display array first, and let each row look up its checked state from its own asset.

<span id="verifying-the-operation-range-using-a-read-only-counter" aria-hidden="true"></span>
## Verifying Operation Scope with Read-Only Counts and Reference Locations

To verify the interaction without deleting any assets, use a test list that scrolls across multiple screens and record the display array length, checkbox cache length, and selected set length. Click "Select All," scroll to the bottom to inspect newly displayed rows, then switch filters and read all three counts; observing the candidate list alone is enough to check the operation range.

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

For reference locations, the English subtitles point to `SListView` in Chapter 04, Lesson 010 at 03:25, list refresh in Lesson 015 at 04:48, and filtering in Lesson 020 at 05:10, with the source pinned to commit `fcda5a9` in Shuyang Xing's learning repository.
