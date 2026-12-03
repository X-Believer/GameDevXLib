---
title: "为什么只有远端玩家漏建 HUD？"
subtitle: "Possession 和 PlayerState 复制是不同入口。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L106"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-076", "gas-scenario-078", "gas-7"]
interviewScenario: "监听主机有 HUD，同一地图里的独立客户端第一次连接却没有 HUD；重生后 HUD 才出现。如何调试首次创建的时机？"
---

## 知识点

Possession 和 PlayerState 复制是不同入口。本地控制器判断决定了有没有对应的视口，网络权威判断决定了谁能改游戏状态。

## 参考回答

示例 GDPlayerController 的 OnRep_PlayerState 会补一次 CreateHUD，处理 PlayerState 和 Hero 准备顺序不同的情况。对比客户端和主机的 CreateHUD 日志，记录 PlayerState 指针、本地控制器条件和 WidgetClass，区分早到直接 return、蓝图类遗漏及根本没有触发。修复后用独立远端客户端首次加入验证，不能只看主机或第二次重生。

## 追问

如果 PlayerState 换到了另一份对象，已经创建的 HUD 要怎样重新附着数据源？
