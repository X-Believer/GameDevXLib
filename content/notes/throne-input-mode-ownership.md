---
title: "菜单已经关了，为什么角色还收不到输入？"
subtitle: "跟着 Throne 的两种输入模式，分开检查事件去向、鼠标光标和接收输入的玩家。"
kind: "课程对读"
group: "Throne · In-Game Widgets"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne UMG 输入模式 PlayerController UIOnly GameOnly 键盘焦点 鼠标"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 输入模式切换","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/e655845e94a4184b0bf5b14c79f7b7d6944f8ad8"}]
---

玩家在 Throne 主菜单点下「开始」。关卡已经显示，他按住方向键，角色仍站在原地。关闭菜单只把它移出了画面。看看光标是否仍可见、玩家控制器现在把输入交给谁，就能判断是游戏没有接管输入，还是接到了输入却没有移动。

## 把切换写成一对操作

课程把切换封装成供蓝图调用的函数。个人实现从 WorldContextObject 找到世界，再取第一个玩家控制器。游戏模式分支设为 FInputModeGameOnly 并隐藏光标，界面分支设为 FInputModeUIOnly 并显示光标。把两个动作放在同一处，打开和关闭菜单的调用方就能用同一套规则恢复控制。光标的可见性改变时，输入路由仍需明确设置。[个人实现 · 输入模式切换](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216)

## 一个看似成功的测试会漏掉什么？

只用鼠标点一下按钮，能确认点击到了 UMG，却无法证明关闭以后移动、视角和快捷键已经恢复。反过来，关卡里能走动，也无法证明手柄可以给菜单里的第一个按钮取得焦点。阅读这段函数时，可以看到它没有指定某个控件作为焦点。若遇到“鼠标能用，键盘不能选”的问题，先观察打开菜单后的焦点落点，再查移动绑定。

## 换一个玩家仍然正确吗？

先做一次“打开、关闭、再打开”，分别检查方向键、确认键、光标和角色移动。然后考虑分屏：如果由第二位玩家打开菜单，函数取出的第一个控制器是否就是发起这次操作的人？若你的需求是每位本地玩家独立打开菜单，可把所属的玩家控制器作为参数传进来，再用同一组交互验证。这是根据个人实现提出的迁移练习，课程示例针对单人流程。

阅读定位为 In-Game Widgets 第 10 节英文字幕（至 06:37）。03:48 至 04:59 讲解两种输入模式与光标的配对，05:57 开始返回关卡演示。个人实现使用 Throne 命名。

