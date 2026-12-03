---
title: "Select two texture sets and run the material tool. Where should it create the material?"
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

Select one image from each of the two directories, and click to create materials instantly. The tool needs to answer two questions: "Where should the new assets be placed?" and "What is the default name for them?" The project solves these two problems by iterating through the selected images, so the result will change depending on the first available texture in the input array.

## The first valid input carries two decisions

Preprocessing rejects empty selection areas. Objects that can be loaded but are not of the Texture2D type will cause the entire operation to stop; items that fail to load will be skipped. The output directory for the first successfully processed texture settings is automatically named, with the name starting from the first texture, removing the prefix "T_" and adding "M_". The remaining textures in the same batch can still participate in the process. Even if the material name is manually specified, the directory will still be based on the first texture. [Pre-selection Area and Name Judgment](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49) [Extract textures, directories, and automatic names](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129)

The tool next checks the name in the destination directory and creates the asset through AssetTools and UMaterialFactoryNew. A null result triggers an error. There is also a less obvious edge case: a nonempty selection in which every asset fails to load can leave the loop reporting success. The later directory and name then have no valid source. Check the output texture count and path before creating the asset, and report the specific reason if either is missing. [Directory checks and factory creation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149)

## Provide the tool with a verifiable result for preview

Using two texture records from Stone and Wood, swap the order of input, write the expected output path and automatic material name once each; then add a valid non-texture object. The entire request is expected to return earlier. If multiple people are involved, display the "full package path to be created" and a list of textures to enter next to the creation button, which is more reliable than requiring users to remember how to arrange the multiple options in the editor.

## read position

Chapter 06, Lesson 005 preprocesses the selection at 06:13. Lesson 006 checks whether a name is already taken at 01:53. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
