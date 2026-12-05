---
title: "SuperManager | UE editor tools and asset audits"
subtitle: "Build a Slate editor panel that narrows asset investigations using package references and duplicate-name groups."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["Learning_ExtendEditor","UE 5.3","C++","Slate","Editor Module","EditorAssetLibrary","asset references","indexing","editor tooling"]
sources: [{"label":"Learning_ExtendEditor","url":"https://github.com/X-Believer/Learning_ExtendEditor"},{"label":"Editor tab registration","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L230-L252"},{"label":"Package reference scan and duplicate-name grouping","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L608"},{"label":"Plugin module declaration","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/SuperManager.uplugin"}]
related: ["shuyang-projects","editor-unused-referencer-evidence","editor-duplicate-name-groups","editor-plugin-slate-style"]
---

A content folder has accumulated several identically named assets and some files with no apparent references. SuperManager is an editor extension from a UE 5.3 course project. It gives the person cleaning up the folder a smaller set of candidates to inspect.

## From candidates to evidence

The editor module registers a tab with `FGlobalTabmanager`, and Slate handles the list and interactions. The tool queries package referencers and lists assets with no returned references. Another path groups assets by name in a multimap. The first operation is a useful example of querying incoming graph edges, while the second raises the question of when to key by short name or package path. Runtime string loads, configuration references, and soft paths are worth checking before removing important assets.

## Résumé highlights

- Extended UE 5.3 with a C++ editor module and Slate panel for inspecting assets within a selected scope.
- Implemented package-reference filtering and duplicate-name grouping, with concrete examples for discussing asset identity and safe cleanup decisions.
