---
title: "SuperManager | UE Editor Tooling and Asset Auditing"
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

As a project's content folder expands over time, it often accumulates several identically named assets alongside files with no apparent references. Manually cleaning up a large directory without clear filtering carries a high risk of breaking dependencies. Built as an editor extension from a UE 5.3 course project, SuperManager provides a dedicated editor panel that narrows down the scope, giving the person cleaning up the folder a smaller, manageable set of candidates to inspect.

<span id="from-candidates-to-evidence" aria-hidden="true"></span>

## From Candidates to Reference Evidence

Under the hood, the editor module registers a dockable tab using `FGlobalTabmanager`, while Slate handles the list rendering and user interactions. When scanning a selected folder, the tool splits its inspection logic into two distinct paths: one path queries package referencers and filters assets with no returned references into a candidate list, while another path groups assets by name using a multimap to surface duplicates.

These two operations highlight different aspects of asset management and graph traversal. Querying package referencers serves as a practical example of inspecting incoming edges on a dependency graph, whereas duplicate-name grouping raises the fundamental design question of asset identity—specifically, when to key lookups by short name versus the full package path. However, static reference checks do not capture every usage pattern. Runtime string loads, configuration references, and soft paths can all alter cleanup decisions, making it worth checking actual loading paths before removing important assets.

<span id="résumé-highlights" aria-hidden="true"></span>

## Résumé and Technical Summary Highlights

When summarizing this tool for engineering reviews or technical résumés, the implementation can be framed around two core deliverables:

- Extended UE 5.3 with a C++ editor module and Slate panel for inspecting assets within a selected scope.
- Implemented package-reference filtering and duplicate-name grouping, with concrete examples for discussing asset identity and safe cleanup decisions.
