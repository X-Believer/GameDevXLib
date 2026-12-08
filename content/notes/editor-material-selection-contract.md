---
title: "同时选两套贴图，一键材质会建立在哪个目录？"
subtitle: "梳理批量工具怎样从编辑器选区决定资产名、包路径与失败时机。"
kind: "课程对读"
group: "ExtendEditor · 材质工具"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "AssetTools UMaterialFactoryNew FAssetData PackagePath 纹理 资产命名"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"创建前的选区与占名判断","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49"},{"label":"提取纹理、目录及自动名","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129"},{"label":"目录检查与工厂创建","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

当美术人员从两个不同目录各挑一张贴图，准备点击一键生成材质时，工具必须先回答两个问题：新资产建在哪个目录，以及默认名称是什么。如果实现方式是按顺序遍历输入选区，最终落点与默认命名就会随数组中第一张可用纹理而变化。

<span id="第一个有效输入承担了两种决定" aria-hidden="true"></span>

## 首张有效纹理决定目录与默认命名

预处理阶段会先拦截空选区。在加载与类型校验中，凡是能够加载但类型不是 `Texture2D` 的对象，都会让整次操作提前终止；而加载失败的条目则会被跳过，不影响后续检查。

当第一张通过校验的纹理出现后，它会同时承担目录与自动命名两项决定。工具会依据这张首张有效纹理确定输出目录，并把它的名称去掉开头的 `T_` 后加上 `M_` 作为默认材质名。同一批次里的其余纹理依然可以参与后续的节点接线，但即使用户手工指定了材质名称，输出目录仍然由第一张纹理决定。 [提取纹理、目录及自动名](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129)

完成选区过滤与首张纹理定调后，工具会先到目标目录核对名称是否已被占用，再通过 `AssetTools` 与 `UMaterialFactoryNew` 创建材质资产；若返回为空，则会触发错误提示。 [创建前的选区与占名判断](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49)从源码逻辑来看，这里存在一个容易被忽略的边缘情况：当输入选区非空，但所有项都加载失败时，循环结束后仍有可能返回成功状态，导致后续的目录与命名缺乏有效来源。更稳妥的做法是在真正创建资产前检查输出纹理数量与目标路径，并在缺失时给出明确的失败原因。 [目录检查与工厂创建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149)

<span id="给工具预览一个可核对的结果" aria-hidden="true"></span>

## 用对照案例与路径预览减少误判

在实际排查或验证行为时，可以把来自 `Stone` 与 `Wood` 的两条纹理记录放在一起对照。交换两者的传入顺序后，各自对应的预期输出路径与自动材质名也会随之互换；如果再向输入中加入一个有效的非纹理对象，整次请求则会因类型不符而提前返回。

在多人协作的场景下，与其让使用者去记忆编辑器在多选状态下如何排列选项，不如直接在创建按钮旁展示“将创建的完整包路径”以及本次输入纹理清单。这样在点击生成前就能核对落点与输入内容，降低跨目录误建的几率。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间定位与源码锚点

按英文字幕定位，选区预处理对应第 06 章第 005 节 `06:13`，占名检查对应第 06 章第 006 节 `01:53`。相关对照基于 Shuyang Xing 个人学习仓库的提交 `fcda5a9`。
