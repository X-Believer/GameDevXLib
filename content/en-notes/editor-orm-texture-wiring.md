---
title: "Why Does Metal Look Like Matte Plastic Even After Connecting an ORM Texture?"
subtitle: "Check the three channels of a packed texture, how the data is sampled and how the importer recognizes its name."
kind: "课程对读"
group: "ExtendEditor · 材质工具"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "ORM Mask Compression sRGB Roughness Metallic Ambient Occlusion"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Packaging and Common Texture Mode Splitting", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69"}, {"label": "Masking settings and three-channel connections", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}, {"label": "Epic · Packaging and Sampling of Texture Masks", "url": "https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine"}]
---

When a material sphere in the viewport looks like matte plastic, tweaking the scene lighting first rarely addresses the root cause. An ORM texture packs ambient occlusion, roughness, and metallic values into separate channels of a single asset so a quick material tool can read the texture and route scalar values to the corresponding material inputs, provided the export preset, texture sampling settings, and material pins follow the same conventions. As Epic's texture mask documentation explains, reading mask data in linear space is important, and simply seeing three lines connected in the graph easily misses subtle mismatches. [Epic · Packaging and Sampling of Texture Masks](https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine)

<span id="after-recognizing-the-file-the-tool-also-modified-the-original-texture" aria-hidden="true"></span>

## Tool Behavior During Material Setup and Hidden Risks

When building a material, the tool branches based on the selected packaging mode. In the ORM branch, it checks whether the file name contains a configuration string to recognize the texture, sets mask compression, turns off sRGB, notifies the editor that the textures have changed, and creates a node using Mask sampling with R wired to environmental masking, G to roughness, and B to metallicness. Because these changes apply directly to the selected texture assets, it is worth checking the sampling expectations of any other materials that reference those same textures. [Packaging and Common Texture Mode Splitting](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69) [Masking settings and three-channel connections](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405)

This wiring matches the ORM conventions used here, whereas other art pipelines may place metalness in R or store smoothness in the opposite direction of roughness. A matching file name alone does not confirm that the channel layout is right, especially when identification relies on substring matching that can catch textures with coincidental names.

<span id="analyze-each-channel-using-a-pure-color-mask" aria-hidden="true"></span>

## Silent Channel Mismatches and Pure-Color Mask Checks

Suppose an exporter writes metallic into green while the tool reads metallic from blue; the file name can still match and the generated material can still compile, making the setup appear successful on the surface. Inspecting the selected asset, raw channel outputs, and connected inputs helps clarify what is happening, including checking other materials that share the same texture after its import settings are updated.

To narrow it down, build three test textures with only the R, G, or B channel set to 1, preview each sample output on its own in the material editor, and then check the material input it feeds. Under this convention, pure green produces roughness 1 and metallic 0, while pure blue does the reverse; if an individual channel reads as expected but the sphere reacts the other way around, inspect the pins, whereas if a mid-gray mask is already off at the sample stage, check the sRGB and compression settings.



## read position

For reference, name matching appears in the English subtitles at Chapter 06, Lesson 008, 06:05, packed-texture node wiring appears in Lesson 014 at 10:17, and the source is pinned to fcda5a9 in Shuyang Xing's learning repository.
