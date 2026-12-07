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

玩家在 Throne 主菜单点下「开始」，关卡画面随即展开，但按住方向键时角色却站在原地一动不动。把菜单从屏幕上移出，并不等于把控制权交还给了游戏逻辑。在排查移动组件之前，先观察屏幕上的光标是否依然可见，并确认玩家控制器当前把输入交给了谁，就能区分是游戏根本没接管输入，还是接到了输入却没有驱动位移。

<span id="把切换写成一对操作" aria-hidden="true"></span>

## 把模式切换写成成对的规则

在《In-Game Widgets》第 10 节的英文字幕中（全片至 06:37，其中 03:48 至 04:59 讲解输入模式与光标状态的配对，05:57 起演示返回关卡），课程把切换逻辑封装成了供蓝图调用的函数。在采用 Throne 命名的个人实现里，函数先通过 `WorldContextObject` 找到当前世界，再取出第一个玩家控制器。进入游戏分支时，代码设置 `FInputModeGameOnly` 并隐藏光标；切向界面分支时，则设置 `FInputModeUIOnly` 并显示光标。把这两组操作写在同一处，打开与关闭菜单的调用方就能共用同一套规则来交接控制权——因为即便光标的可见性已经改变，输入路由本身仍需要显式设置。[个人实现 · 输入模式切换](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L192-L216)

<span id="一个看似成功的测试会漏掉什么" aria-hidden="true"></span>

## 看似跑通的测试会漏掉什么

在开发验证中，单靠鼠标点一下按钮只能确认 UMG 收到了点击事件，却无法证明菜单关闭后角色移动、视角旋转和快捷键是否都已恢复。反过来，角色能在关卡里正常走动，也无法证明手柄在打开菜单时能自动把焦点落到第一个按钮上。

阅读这段个人实现的函数可以看到，代码里并没有指定任何具体控件作为初始焦点。如果在测试时遇到“鼠标能点，但键盘方向键无法选中按钮”的情况，应该先检查菜单打开瞬间的焦点落点，而不是急着去查角色移动的按键绑定。

<span id="换一个玩家仍然正确吗" aria-hidden="true"></span>

## 换一个玩家后，这套逻辑还成立吗

在确认单人流程稳妥之前，可以先执行一次完整的“打开、关闭、再打开”测试循环，逐一核对方向键、确认键、光标状态与角色移动的响应。

接着需要审视分屏场景下的边界条件：课程示例面向的是单人流程，而个人实现默认获取的是世界里的第一个玩家控制器。如果分屏模式下由第二位本地玩家打开了菜单，函数取出的第一个控制器就未必是发起这次操作的玩家。针对这一情况，基于个人实现延伸出的迁移思路是：若项目需要支持每位本地玩家独立打开菜单，可以把对应的玩家控制器作为参数传入切换函数，再沿用同一组交互步骤进行验证。
