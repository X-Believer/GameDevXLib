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

美术从两个目录各选一张图，点下一键建材质。工具需要回答“新资产放哪里”和“默认叫什么”。项目通过遍历选区回答这两个问题，因此结果会随输入数组里第一张可用纹理变化。

## 第一个有效输入承担了两种决定

预处理先拒绝空选区。能加载但并非 Texture2D 的对象会令整个操作停止；加载失败的项被跳过。首张通过检查的纹理设定输出目录，自动命名也从首张纹理取名，去掉开头的 T_ 再加 M_。同批其余纹理仍可参加接线。即使手工指定材质名，目录仍来自第一张纹理。[创建前的选区与占名判断](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L17-L49) [提取纹理、目录及自动名](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L96-L129)

接下来工具在目标目录中检查名称，再调用 AssetTools 和 UMaterialFactoryNew 建立资产，返回空会走错误提示。这里有一个读代码可见的边缘情况：若选区并非空、所有项却都无法加载，循环结束仍可能返回成功，后面的目录和命名就缺少有效来源。可在真正创建之前检查输出纹理数和路径，给出具体失败原因。[目录检查与工厂创建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L131-L149)

## 给工具预览一个可核对的结果

用来自 Stone 和 Wood 的两条纹理记录，交换传入顺序，各写一次预期的输出路径与自动材质名；再加入一个有效的非纹理对象，预期整个请求提前返回。如果多人使用，创建按钮旁展示“将创建的完整包路径”和输入纹理清单，比要求使用者记住编辑器如何排列多选项更可靠。

## 对读位置

英文字幕定位到第 06 章第 005 节 06:13 的选区预处理、第 006 节 01:53 的占名检查。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
