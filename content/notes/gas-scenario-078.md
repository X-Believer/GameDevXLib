---
title: "重生后 HUD 出现两套，怎么定位是谁重复创建？"
subtitle: "拥有视口与拥有某个 Pawn 不等价。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CreateHUD"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-077", "gas-scenario-079", "gas-7"]
interviewScenario: "改了角色重生流程后，主机偶尔出现重叠 HUD，两套按钮都能点。客户端也可能收到两次创建请求。如何稳妥修复？"
---

## 知识点

拥有视口与拥有某个 Pawn 不等价。可重入的创建函数应针对显示对象的生命周期去重，保留现有订阅或明确地拆掉再接。

## 参考回答

示例以 Controller 的 UIHUDWidget 指针作为一次性门槛。给每次 CreateHUD 打印 Controller、Pawn、PlayerState 和 Widget 的对象名，并给蓝图任何独立的 Create Widget 标同样日志，确定是两个不同 Controller、角色蓝图另建，还是相同 Controller 清掉了引用却未移除旧 Widget。保留单一创建入口并把绑定重置与视图创建分开；连续重生三次核查视口仅一个实例。

## 追问

如果正在切地图，哪个对象应该负责移除旧 Widget 并撤销监听？
