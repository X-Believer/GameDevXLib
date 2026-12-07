---
title: "SuperManager｜UE 编辑器工具与资产排查"
subtitle: "用编辑器模块和 Slate 承载资产排查工具，按包引用与名称分组筛选候选对象。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["Learning_ExtendEditor","UE 5.3","C++","Slate","Editor Module","EditorAssetLibrary","引用关系","索引","辅助工具"]
sources: [{"label":"Learning_ExtendEditor","url":"https://github.com/X-Believer/Learning_ExtendEditor"},{"label":"编辑器面板注册入口","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L230-L252"},{"label":"包引用扫描与重名分组","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L572-L608"},{"label":"插件模块声明","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/SuperManager.uplugin"}]
related: ["shuyang-projects","editor-unused-referencer-evidence","editor-duplicate-name-groups","editor-plugin-slate-style"]
---

当一个内容目录不断膨胀，内部往往会积累多个同名资产，同时混杂着一些看起来从未被引用过的文件。面对庞大的资产库直接手动清理极易出错，而源自 UE 5.3 编辑器扩展课程的 SuperManager 插件，正是为此提供了可打开的编辑器面板，让资产整理者能够先在目录范围内缩小排查目标，锁定高风险的候选名单。



## 从候选名单追到引用证据

在底层实现上，SuperManager 的编辑器模块通过 `FGlobalTabmanager` 注册独立的停靠面板，并交由 Slate 框架处理资产列表展示与交互操作。工具在扫描选定目录时，核心逻辑分为两条并行路径：一条路径通过查询包引用者，将查不到任何引用的条目筛选并放入候选列表；另一条路径则利用多值映射按资产名称进行归组，从而把散落在各处的同名资产集中呈现。

这两条路径在数据结构和资产识别上各有侧重点。包引用查询本质上是在资产依赖图上追溯入边，适合用来评估资产的静态受依赖程度；而重名分组则直指资产身份的区分问题，开发者需要权衡索引键究竟该选用短名还是完整的包路径。需要注意的是，静态引用查询无法覆盖所有使用场景。运行时按字符串动态加载、配置文件中的硬编码引用，或是各类软路径指向，都可能改变最终的清理判断，因此在删除关键资产前，必须结合真实的加载路径进行复核。

<span id="简历表述" aria-hidden="true"></span>

## 简历与技术复盘表述

在向团队汇报或撰写技术履历时，可以将该插件的工程价值提炼为以下核心要点：

- 使用 UE 5.3 C++ 编辑器模块与 Slate 扩展资产整理流程，实现编辑器面板和目录范围内的候选过滤。
- 实现包引用查询与同名分组，能说明引用覆盖范围、重名资产的身份区分和删除前的复核方法。
