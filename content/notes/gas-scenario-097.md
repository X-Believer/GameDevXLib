---
title: "蓝图没实现 UI 事件，为什么 C++ 打印显示一切正常？"
subtitle: "BlueprintImplementableEvent 声明接口，使用它的 C++ 调用不是该界面绘制逻辑的实现。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation void SetCurrentHealth"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHUDWidget.h · void SetCurrentHealth", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/UI/GDHUDWidget.h#L32"}, {"label": "GDPlayerController.cpp · CreateWidget<UGDHUDWidget>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L38"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-096", "gas-scenario-098", "gas-7"]
interviewScenario: "替换 HUD 资源后 C++ 日志证明 SetCurrentHealth 和 SetMaxHealth 被调用，但画面完全不变。怎样定位跨 C++ 与蓝图的边界？"
---

## 知识点

BlueprintImplementableEvent 声明接口，使用它的 C++ 调用不是该界面绘制逻辑的实现。类和实例正确仍需核实蓝图有事件实现。

## 参考回答

GDHUDWidget.h 声明 SetCurrentHealth 等事件，CreateHUD 创建由 UIHUDWidgetClass 配置的类型并推初值。检查运行时对象类，进入对应 Widget 蓝图的实现事件，确认是否写到仍在显示的进度条组件。用可见的测试文本先打通事件，再恢复正常样式，能区分走错实例、未实现和目标控件引用失效。

## 追问

给 UI 契约加自动化时，如何测试 C++ 调用确实触发了可见文本？
