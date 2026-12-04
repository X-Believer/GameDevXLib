---
title: "按下设置键后，菜单应在哪个时刻拿到参数？"
subtitle: "跟踪一个软类引用从请求加载到进入 CommonUI 指定栈的全过程。"
kind: "课程对读"
group: "FrontendUI · 菜单栈"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "CommonUI 异步资源 GameplayTag AddWidget OnCreatedBeforePush"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"主布局注册与查询","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21"},{"label":"软类加载和两次回调","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61"},{"label":"确认窗注入初始化信息","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L85-L98"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

玩家第一次打开设置，资源可能还在磁盘上。打开命令手里只有两个线索：目标容器的 Gameplay Tag，以及要显示页面的软类引用。前者决定页面叠在哪里，后者决定加载哪个类。调试时先写下这两个值，比只盯着屏幕上的空白更快。

FrontendUI 用 CommonUI 把页面放在带顺序的容器里。主布局能同时管理普通界面和浮在上层的确认窗。这一章的任务是打开指定容器中的确认页面。类可能仍未加载，页面也还没有实例，调用方需要等到正确的一刻把文案和操作回调注入。

## 页面在什么时候可以使用？

主布局在运行时把标签与容器配对；重复标签保留第一次注册的对象。异步加载完成后，子系统拿到实际的类，再按标签寻找栈。这里有两个明确的前提：根布局已登记，目标标签存在。项目用断言表达这些前提，打开失败时可从布局初始化顺序查起。[主布局注册与查询](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_PrimaryLayout.cpp#L7-L21) [软类加载和两次回调](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L40-L61)

显示确认窗给出了很好的例子。容器创建实例时先通知调用方，此时填入标题、按钮及回调；容器完成添加并返回后，调用方才收到第二次通知。两个阶段传入同一个页面实例。把初始化逻辑同时挂在两个阶段，会有两次添加监听或两次请求业务数据的风险。[确认窗注入初始化信息](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendUISubsystem.cpp#L85-L98)

比如退出设置前要问玩家是否保存，确认窗第一次出现就应该显示对应文案和正确的按钮行为。类加载只意味着可以创建对象。创建回调拿到实例之后填入标题与处理逻辑，容器层的完成通知则适合处理界面已经入栈后的动作。这样可以从日志判断白屏是对象没创建、数据没赋值，还是容器没显示。

## 用一次冷启动辨别故障

给请求发出、类加载完成、实例初始化、容器返回四个位置加带页面名的日志。若类已加载而第一条初始化日志始终缺席，查看栈注册；若页面能打开但第一帧文字错误，查看参数在第几阶段设置。快速连点还值得单独验证，因为这段函数没有给同名请求去重。

## 对读位置

英文字幕定位到第 02 章第 008 节 04:11 的栈注册、第 011 节 14:47 的异步入栈。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
