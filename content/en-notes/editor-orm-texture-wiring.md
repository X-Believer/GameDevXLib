---
title: "The ORM map is connected. Why does the metal still look like matte plastic?"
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

When the appearance of a material sphere is incorrect, it's easy to overlook the problem just by looking at "three lines connected". Each color channel of the packed texture represents a scalar value here. The export preset, sampling settings, and material pins all need to follow the same conventions. Epic's texture mask documentation also explains the importance of reading mask data in linear space. [Epic · Packaging and Sampling of Texture Masks](https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine)

An ORM texture stores ambient occlusion, roughness and metallic as separate data channels. The course’s quick material tool reads that one asset and directs three scalar values to separate material inputs. Packing keeps those parameters together, provided the exporter and the shader agree which value each channel holds. When metal resembles plastic, check the data reaching the nodes before changing the lighting.

## After recognizing the file, the tool also modified the original texture.

First, the selected packaging mode is used for branching. The ORM branch identifies textures based on whether the file name contains a configuration string. Next, mask compression is set, sRGB is turned off, and the editor is notified that the textures have changed. Then, a node using Mask sampling is created, with R connected to environmental masking, G to roughness, and B to metallicness. The modifications are applied to the already selected texture assets; if other materials also reference them, it is necessary to verify the sampling expectations. [Packaging and Common Texture Mode Splitting](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69) [Masking settings and three-channel connections](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405)

This set of connections corresponds to the ORM conventions of this project. Other art pipelines may also assign metalness to R, or store smoothness in the opposite direction of roughness. A "matching" file name does not guarantee correct content layout; especially when substring matching is used for identification, it's easy to include texture names that seem coincidental.

Suppose an exporter writes metallic into green while the tool reads it from blue. The filename can still match and the generated material can still compile. Looking at the selected asset, the raw channel outputs and the connected inputs gives a clearer diagnosis. Other materials using that same texture are worth including because the tool changes its import settings too.

## Analyze each channel using a pure color mask

Build three test textures, with just the R, G or B channel set to 1. In the material editor, preview each sample output separately before inspecting the material input it feeds. Under this convention, pure green yields roughness 1 and metallic 0. Pure blue does the reverse. If the independent channel reads correctly but the sphere responds the other way around, inspect the pins. If a mid-gray mask is already wrong at the sample, check sRGB and compression settings.

## read position

Chapter 06, Lesson 008 matches names at 06:05. Lesson 014 connects packed-texture nodes at 10:17. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
