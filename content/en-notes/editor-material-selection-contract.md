---
title: "When Selecting Two Texture Sets, Which Folder Gets the One-Click Material?"
subtitle: "Follow how a batch tool turns an editor selection into an asset name and package path, and identify where it can fail."
kind: "课程对读"
group: "ExtendEditor · 材质工具"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "AssetTools UMaterialFactoryNew FAssetData PackagePath Texture Asset Name"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Pre-selection Area and Name Judgment", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49"}, {"label": "Extract textures, directories, and automatic names", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129"}, {"label": "Directory Check and Factory Creation", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

When an artist picks one texture from each of two directories and clicks to generate a material in one step, the tool has to resolve two things first: where the new asset goes and what its default name should be. If the implementation iterates through the input selection in order, both the destination folder and the default name depend on whichever valid texture appears first in the array.

<span id="the-first-valid-input-carries-two-decisions" aria-hidden="true"></span>

## First Valid Texture Drives Directory and Default Name

Preprocessing rejects an empty selection upfront. During loading and type checks, any object that loads successfully but is not a `Texture2D` stops the entire operation, whereas entries that fail to load are skipped so the scan can continue.

Once a texture passes validation as the first valid item, it governs both the output directory and the automatic name. The tool derives the destination folder from this first valid texture and forms the default material name by stripping a leading `T_` and prepending `M_`. Remaining textures in the same batch can still take part in wiring, while the output directory still comes from the first texture even if a material name is entered manually. [Extract textures, directories, and automatic names](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129)

After filtering the selection and establishing the first texture, the tool checks whether the target name already exists in the destination folder, then creates the asset via `AssetTools` and `UMaterialFactoryNew`, surfacing an error if creation returns null. [Pre-selection Area and Name Judgment](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49) Reading the code reveals a subtle edge case: if the selection is non-empty yet every item fails to load, the loop can still finish and look like success even though directory and naming lack a valid source. Checking the output texture count and target path before creating the asset—and reporting the exact reason when either is missing—makes that failure explicit. [Directory checks and factory creation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149)

<span id="provide-the-tool-with-a-verifiable-result-for-preview" aria-hidden="true"></span>

## Verify Behavior With Swapped Inputs and Path Previews

To check how the rule behaves in practice, take two texture records from `Stone` and `Wood` and swap their order in the input array; each ordering produces its own expected output path and automatic material name. Adding a valid non-texture object into the mix causes the whole request to return early.

When multiple people use the tool, displaying the full package path to be created along with the incoming texture list right next to the create button is more dependable than expecting users to remember how the editor orders multi-selections.

<span id="read-position" aria-hidden="true"></span>

## Lesson Timestamps and Source Reference

In the English subtitles, selection preprocessing appears in Chapter 06, Lesson 005 at `06:13`, and the name-collision check appears in Chapter 06, Lesson 006 at `01:53`. This reference corresponds to commit `fcda5a9` in Shuyang Xing's personal learning repository.
