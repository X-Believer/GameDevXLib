---
title: "快捷键已经出现在编辑器设置里，为什么按下去没有反应？"
subtitle: "从命令描述追到动作映射，再检查当前编辑器的命令列表是否接入了插件。"
kind: "课程对读"
group: "ExtendEditor · 编辑器命令"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "TCommands FUICommandList UI_COMMAND MapAction LevelEditor 快捷键"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"命令与默认组合键","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomUICommand/SuperManagerUICommands.cpp#L8-L25"},{"label":"命令映射到动作","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523"},{"label":"接入关卡编辑器命令列表","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L280-L289"},{"label":"模块注册与卸载","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

插件为锁定选择定义 Alt+W，为解锁定义 Alt+Shift+W。能在快捷键设置里搜索到它们，表明编辑器知道这两个动作的名字。要让当前视口执行操作，还要让负责处理这份输入的命令列表找到对应的回调。

SuperManager 是 ExtendEditor 课程中给 UE 编辑器加工具的插件。这一节的锁定操作针对关卡选择。编辑器注册命令时，可以把它展示在偏好设置里；真正按下按键时，当前窗口或控件会参与输入分发。理解这层关系后，快捷键“存在但没执行”的症状才有明确的检查顺序。

## 从定义顺着输入走一遍

UI_COMMAND 描述操作文本、动作类型及默认组合键。模块启动时注册命令，创建自己的 FUICommandList，并用 MapAction 把两个命令分别连接到回调。插件接着将这份列表追加到关卡编辑器的既有命令列表中。少了最后一步，命令和回调都存在，却可能始终到不了当前编辑器的分发路径。关闭模块时项目也注销命令描述。[命令与默认组合键](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomUICommand/SuperManagerUICommands.cpp#L8-L25) [命令映射到动作](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523) [接入关卡编辑器命令列表](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L280-L289) [模块注册与卸载](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49)

回调复用菜单锁定和解锁用的业务函数，并打印命令已到达的日志。如果菜单点击有效、快捷键无日志，先检查焦点所在的编辑器、用户自定义键位和列表接入。若日志已经出现，输入绑定大体已走通，接着检查操作对象和选择状态。别用一条“看起来什么都没发生”同时解释这两种情况。[命令映射到动作](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L498-L523)

先在关卡视口用菜单锁定同一个测试对象，观察状态有没有改变。再让焦点回到视口，触发快捷键并对照回调日志。两种入口走到同一业务函数，所以彼此结果不一致时，可以先缩小到按键映射和焦点环境。等确认回调已经进入，才有理由继续检查对象是否还处于可选择状态。

## 做一次跨窗口对照

在测试关卡中选中测试 Actor，先点菜单，再用同一操作的快捷键。接着将焦点移到文本框或另一种资产编辑器，重复并记录回调是否到达。产品若明确要求全局可用，应审查实际要支持的命令上下文；这里展示的接入点是关卡编辑器，不能仅凭默认键位推断所有窗口都会响应。

## 对读位置

英文字幕定位到第 09 章第 003 节 02:21 的命令注册、第 004 节 02:56 的动作绑定。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
