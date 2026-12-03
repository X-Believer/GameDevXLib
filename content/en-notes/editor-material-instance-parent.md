---
title: "The tool created a material instance. Why are there no textures to override?"
subtitle: "Trace three separate requirements: creating the instance, assigning its parent material and exposing parameters it can override."
kind: "课程对读"
group: "ExtendEditor · 材质实例"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Vince Petrelli", "Shuyang Xing"]
keywords: "UMaterialInstanceConstant is a parameter related to the material instance. It inherits from the TextureSample AssetTools."
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Creating an instance is an independent optional step.", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89"}, {"label": "Selected textures for sample usage", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395"}, {"label": "Instance Factory and Parent Material Binding", "url": "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427"}, {"label": "Vince Petrelli · Course Public Catalog", "url": "https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}, {"label": "Epic · Creating and Using Material Instances", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine"}]
---

In one directory, there are both M_Stone and MI_Stone. It seems that the tool now supports skinning. However, when I click on the instance, I cannot find any options to override the roughness texture. The material instance can inherit the rendering results of the parent material; what can be changed in the instance depends on which parameters of the parent material are exposed to the outside. [Epic · Creating and Using Material Instances](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

## Creating objects and making them public is two separate processes.

The tool first creates the parent material. A Boolean option controls whether it also creates a constant material instance. It removes the leading M_, adds MI_ and passes the name to AssetTools and the corresponding factory. Only after the result casts successfully does it assign the parent material, notify the editor and return. Failure at this stage has a separate error message. Record success for the parent asset and instance independently. [Optional instance creation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89) · [Instance factory and parent assignment](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427)

In packaging texture branches, the code directly assigns values to ordinary texture samples and then connects them to material properties. This assignment allows the image to use the texture, but no texture parameter is defined for this node that can be overridden by name within instances. If the requirement is for artists to switch the same type of texture between multiple instances, the parent image should be designed with texture sample parameters with stable names, so that the expected override options appear on the instance side. [Selected textures for sample usage](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395) [Epic · Creating and Using Material Instances](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

## First check the parent diagram, then check the instances.

In the Material Instance Editor, verify that the Parent points to the correct target asset. Then, open the parent graph, select the expected texture node, and check the node type and parameter names. If the parent graph has correctly exposed the parameters, check whether the override feature is enabled for the instance's corresponding project. This sequence helps distinguish between issues such as "incorrect parent-child relationship", "parent graph not exposing the parameter", and "parameters exist but inherit default values".

## read position

Chapter 06, Lesson 017 creates a material instance at 03:40. For the texture-sample connections, revisit Lesson 014 at 10:17. The source is pinned to fcda5a9 in Shuyang Xing's learning repository.
