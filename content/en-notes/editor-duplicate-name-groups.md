---
title: "Three assets share a name in the Content Browser. Which one is a duplicate?"
subtitle: "Group assets by short name and locate them by object path. A naming collision alone tells you nothing about the contents."
kind: "课程对读"
group: "ExtendEditor · 资产审查"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "TMultiMap FAssetData - Named Assets Object Path, Content Browser Performance"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Short Name Bucket and Deduplication Output", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L586-L612"}, {"label": "Synchronize browser with asset paths", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L614-L619"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

There is one T_Rock in each of the two level directories. This might be a mistakenly imported duplicate, or it could represent granite and sandstone, respectively. The short name can provide hints about what should be reviewed. Whether the files are identical requires further examination of the asset content, the source from which they were imported, and their usage locations.

## The same process requires two different keys

The project reads AssetName from each FAssetData and stores it in a TMultiMap, which permits duplicate keys. A second pass finds each same-name group and returns its members if it has at least two. AddUnique prevents repeat visits to the group from duplicating a result. When the user locates an asset, the code passes its specific asset path to the Content Browser. Within the same interface, the short name selects a group and the full path identifies one member. [Grouping by short name and deduplicating results](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L586-L612) · [Locating an asset by its path](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L614-L619)

## Calculate grouping with four names

This archive uses Python to count by the last name, with A/T_Rock, B/T_Rock, A/T_Grass, and C/T_Rock as input. The model generates three candidates with the same name, leaving four unique values for the full path. What is being verified here is the grouping rules; no UE is running, nor are texture pixels being compared.

If the same name appears five hundred times, the personal implementation will query the same bucket for each of these five hundred inputs. Then, the members within the group will be sent to AddUnique. A more efficient implementation would involve accessing each bucket only once. When sorting is required, a stable sort based on the full path can be performed, making it easier for users to open and verify members across different directories. Based on this candidate report, any individual element lacking a basis can be automatically deleted.

## read position

Chapter 04, Lesson 024 looks for assets with matching names at 03:10. Lesson 025 locates a result in the Content Browser at 06:15. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
