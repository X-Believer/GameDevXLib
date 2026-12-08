---
title: "The Tool Created an MI, So Why Is There Still No Swappable Texture in the Instance Panel?"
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

When both `M_Stone` and `MI_Stone` appear in the Content Browser, an artist may open the instance to swap in a different roughness texture only to find no slot for it. Even though the instance already inherits from the parent material, which texture inputs can actually be overridden in the instance depends on the parameters exposed in the parent graph. [Epic · Creating and Using Material Instances](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

<span id="creating-objects-and-making-them-public-is-two-separate-processes" aria-hidden="true"></span>
## Asset Creation vs. Parameter Exposure

When generating materials through the tool, creating the assets and exposing parameters follow two separate paths. The tool first creates the parent material, then uses a Boolean option to decide whether to create a constant material instance as well. For the instance name, it strips the leading `M_`, prepends `MI_`, and passes the result to `AssetTools` and the corresponding factory. Only after the cast succeeds does it assign the parent material, notify the editor, and return; because failure at this stage triggers a separate error message, checks on the tool's output should record success for the parent asset and the instance asset independently. [Optional instance creation](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89) [Instance factory and parent assignment](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427)

In the packaging texture branch, however, the code assigns values directly to ordinary texture samples and wires them straight into material properties. While that lets the graph use the texture, it does not define a texture parameter on the node that can be overridden by name inside instances. When the workflow requires artists to swap the same kind of texture across multiple instances, the parent graph needs texture sample parameters with stable names so the expected override options appear on the instance side. [Selected textures for sample usage](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395) [Epic · Creating and Using Material Instances](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

<span id="first-check-the-parent-diagram-then-check-the-instances" aria-hidden="true"></span>
## Checking the Parent Graph Before the Instance

When an expected texture slot is missing in the instance panel, start with the parent graph and then move to the instance. First verify in the Material Instance Editor that `Parent` points to the intended asset, then open the parent graph, select the target texture node, and inspect both its node type and its parameter name. If the parent graph already exposes the right parameter, check whether override is enabled for that entry in the instance; following this order helps separate an incorrect parent-child relationship, a parameter not exposed by the parent graph, and a parameter that exists but still inherits its default value.

<span id="read-position" aria-hidden="true"></span>
## Lesson Timestamps and Source Reference

For reference against the course and repository, the English captions point to material instance creation at `03:40` in Chapter 06, Lesson 017, alongside texture-sample wiring at `10:17` in Lesson 014. The source reference is pinned to commit `fcda5a9` in Shuyang Xing's learning repository.
