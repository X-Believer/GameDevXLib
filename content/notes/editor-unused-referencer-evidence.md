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

清理沉寂资产时，很多人都会先问一句“谁引用了它”。然而在真实项目里，资产还可能经由配置项、代码路径或运行时输入被加载，仅凭一份孤立的候选清单很难直接拍板删除。只有把工具实际检查的边界交代清楚，这份清单才值得交给对应模块的负责人做下一步判断。

<span id="零结果能证明什么" aria-hidden="true"></span>
## 查询返回空列表时，边界到底在哪里

设想你正在编写或审阅一段资产清理脚本：它逐个读取对象路径并调用 `FindPackageReferencersForAsset`，只要返回的引用列表为空，就把该资产塞进待清理候选。按 Epic 文档的说明，这个接口覆盖的是软、硬包依赖；但在运行时内存或代码逻辑里，资产仍可能以其他方式被触及，而缓存的包依赖也可能导致误报。把结论收束在“此查询未找到引用包”，而不是扩大成“项目没有任何地方使用”，才能避免把排查范围说满。如果在个人项目中选中某一行，还能顺着对象路径在内容浏览器里定位到具体资产，方便直接查看对象状态。[列表模式产生审查候选](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L584) [所选行定位到内容浏览器](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L346-L350) [Epic · 查询资产的包引用者](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/EditorScripting/Asset_1/FindPackageReferencersforAsset?application_version=5.4)

再看另一条批处理入口的目录过滤逻辑：代码虽然在逐项遍历 Asset，但在判断排除条件时，却对整个字符串数组调用 `Contains`，去匹配与 `Developers` 等字面值完全相等的元素。可实际数组里常见的往往是完整资源路径，路径中包含某个目录片段，并不等于整个字符串就等于该目录名；这种写法可能漏掉原本想保护的目录。[目录排除与引用检查](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L123-L145)

<span id="设计一份只读审查报告" aria-hidden="true"></span>
## 先用只读审查报告把账算清楚

与其急着做清理动作，不如先设计一份只读审查报告，把判断过程摊开。你可以拿 `/Game/Developers/A/Probe` 和 `/Game/Props/Probe` 这两条测试路径做对照，先写明预期会被排除的对象；对剩下的候选资产，则逐条列出对象路径、引用查询结果以及所属目录的用途。至于那些通过配置按名称加载的样例，更适合交回给负责加载流程的同事复核。这样一来，哪怕最终得到的候选列表为空，报告也能清楚说明哪些路径被排除了、哪些路径确实走过查询。本文通过分析源码与接口语义得出这些判断，整个分析过程无需执行任何删除操作。

<span id="对读位置" aria-hidden="true"></span>

## 课程与源码定位

若需要对照课程进度与代码快照，英文字幕定位在“未使用资产过滤”对应第 04 章第 020 节 05:10，“结果定位”对应第 025 节 06:15，对应源码则固定在 Shuyang Xing 的个人学习提交 `fcda5a9`。
