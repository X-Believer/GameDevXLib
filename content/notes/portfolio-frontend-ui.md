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

玩家点开设置界面，弹窗和常规菜单各自切入对应的层级，而把显示模式改为无边框后，分辨率选项的交互状态也跟着刷新。在这个 UE 5.6 界面学习工程里，这套流程把界面的按需加载和选项状态联动串成了一条清晰的链路。

<span id="设置页打开时要解决两件事" aria-hidden="true"></span>

## 按需加载路由与选项依赖驱动

当设置页面触发打开请求时，界面子系统接收控件的软类引用和目标栈的 Gameplay Tag，在资源异步加载完成后定位到对应的 CommonUI 栈。系统分别在控件入栈前与入栈后向调用方发出回调通知，这种时机切分让调用方可以先往弹窗里填充业务内容，再执行界面显示后的后续动作。

设置层的联动规则直接挂载在选项数据对象上，把可编辑条件和选项之间的依赖关系从界面层剥离出来。当玩家选择无边框模式时，数据规则会禁用分辨率的手动选择，同时为该项指定一个当前显示的数值。由于规则都留在选项数据内部管理，前端 UI 就能复用同一种基础设置控件来呈现不同逻辑的选项。

<span id="简历表述" aria-hidden="true"></span>

## 工程实践与简历表述

在简历或项目复盘中，这套前端架构的实现可以提炼为以下两点：

* 使用 UE 5.6/C++、CommonUI 与 UMG 搭建按标签路由的页面栈，接入软类引用异步加载和弹窗回调。
* 用数据对象组织游戏设置，描述显示模式、分辨率等选项的依赖和禁用条件。
