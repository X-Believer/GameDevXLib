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

一个内容目录积累了多个同名资产，还有一些看起来从来没被引用。SuperManager 是 UE 5.3 编辑器扩展课程中的插件，为内容整理提供可打开的编辑器面板，帮助使用者先缩小排查范围。

## 从候选名单追到引用证据

模块通过 `FGlobalTabmanager` 注册面板，Slate 负责列表和交互。工具查询包引用者，把查不到引用的条目放入候选列表；另一条路径用多值映射按名称归组。查引用适合讲图上的入边，重名分组则适合讲索引键该选短名还是包路径。运行时按字符串加载、配置引用或软路径都可能改变清理判断，对关键资产应结合真实加载路径复核。

## 简历表述

- 使用 UE 5.3 C++ 编辑器模块与 Slate 扩展资产整理流程，实现编辑器面板和目录范围内的候选过滤。
- 实现包引用查询与同名分组，能说明引用覆盖范围、重名资产的身份区分和删除前的复核方法。
