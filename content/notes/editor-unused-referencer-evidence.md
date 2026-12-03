---
title: "“没有引用者”的资产，可以直接列为待删除吗？"
subtitle: "沿着 Asset Registry 的可见范围区分零包引用、运行时使用和目录排除。"
kind: "课程对读"
group: "ExtendEditor · 资产审查"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "EditorAssetLibrary 包引用 FindPackageReferencersForAsset Asset Registry 资产审计"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"列表模式产生审查候选","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L584"},{"label":"目录排除与引用检查","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L123-L145"},{"label":"所选行定位到内容浏览器","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L346-L350"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"},{"label":"Epic · 查询资产的包引用者","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/EditorScripting/Asset_1/FindPackageReferencersforAsset?application_version=5.4"}]
---

清理旧素材时，“谁引用了它”是很好的第一个问题。但团队还可能通过配置、代码或运行时输入找到某个资源。工具生成的候选清单只有清楚说明检查范围，才适合交给负责该模块的人判断。

## 零结果能证明什么？

筛选器逐个取对象路径，调用 FindPackageReferencersForAsset，把返回列表为空的对象加入候选。Epic 文档说明该接口查看软、硬包依赖，内存和代码中还可能有其他用途，且缓存的包依赖可能带来误报。因此“此查询未找到引用包”比“项目没有任何地方使用”更准确。选中一行时，个人项目还能按对象路径定位内容浏览器，以便查看具体对象。[列表模式产生审查候选](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L584) [所选行定位到内容浏览器](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L346-L350) [Epic · 查询资产的包引用者](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/EditorScripting/Asset_1/FindPackageReferencersforAsset?application_version=5.4)

目录筛选也值得单独读一遍。另一个批处理入口虽然在逐项遍历 Asset，排除条件却对整个字符串数组调用 Contains，搜索与 Developers 等字面值完全相等的数组元素。典型元素是完整资源路径，包含目录片段不等于整个字符串等于目录名。这种写法可能漏掉原本想保护的目录。[目录排除与引用检查](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L123-L145)

## 设计一份只读审查报告

用测试路径 /Game/Developers/A/Probe 与 /Game/Props/Probe，写下预期排除项。对剩下的候选，报告列出对象路径、引用查询结果和家目录用途；被配置按名称加载的样例由负责加载流程的人复核。这样，即使候选列表最终为空，也能解释哪些路径被排除，哪些路径实际查过。本文分析源码与接口语义，验证这套判断无需执行删除。

## 对读位置

英文字幕定位到第 04 章第 020 节 05:10 的未使用资产过滤、第 025 节 06:15 的结果定位。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
