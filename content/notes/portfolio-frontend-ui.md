---
title: "Frontend UI｜CommonUI 页面栈与设置系统"
subtitle: "按需加载菜单与弹窗，用设置数据的依赖描述窗口模式和分辨率之间的联动。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["Learning_FrontendUI","UE 5.6","C++","CommonUI","UMG","Gameplay Tags","软引用","异步资源加载","依赖关系"]
sources: [{"label":"Learning_FrontendUI","url":"https://github.com/X-Believer/Learning_FrontendUI"},{"label":"软引用加载和控件入栈","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61"},{"label":"按标签定位 CommonUI 栈","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21"},{"label":"显示模式驱动分辨率选项","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303"}]
related: ["shuyang-projects","frontend-async-widget-stack","frontend-option-dependency","frontend-remap-synthetic-click"]
---

在这个 UE 5.6 界面学习工程里，玩家打开设置时，控件可以按需加载。弹窗和普通菜单进入各自的栈，切到无边框模式时，分辨率的可编辑状态也要跟着更新。

## 设置页打开时要解决两件事

界面子系统接收软类引用与栈的 Gameplay Tag，加载完成后查找对应的 CommonUI 栈，分别在入栈前和入栈后通知调用方。调用方因此能选择先填充弹窗内容，再处理显示后的操作。设置层把可编辑条件和依赖项挂在数据对象上，比如无边框模式会禁用分辨率选择，并为它指定显示值。UI 可以复用同一种设置控件，具体规则继续由选项数据管理。

## 简历表述

- 使用 UE 5.6/C++、CommonUI 与 UMG 搭建按标签路由的页面栈，接入软类引用异步加载和弹窗回调。
- 用数据对象组织游戏设置，描述显示模式、分辨率等选项的依赖和禁用条件。
