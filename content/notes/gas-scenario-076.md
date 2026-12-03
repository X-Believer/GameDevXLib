---
title: "开局先收到属性，血条为什么还是空的？"
subtitle: "事件监听通常只报告绑定后的变化，快照用于填充刚创建的界面。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CreateHUD HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "GDPlayerState.cpp · HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-077", "gas-7"]
interviewScenario: "客户端刚连入时，PlayerState 的生命值已是 85/100，HUD 初次出现却从 0 开始。你会先看复制还是 UI 初始化？"
---

## 知识点

事件监听通常只报告绑定后的变化，快照用于填充刚创建的界面。服务器状态已正确与本地显示已正确，是两项独立判断。

## 参考回答

先在 CreateHUD 打印本地控制器、PlayerState 和生命快照，再记 UMG 绑定与首次绘制时间。示例在 AddToViewport 后主动推送初值，HealthChanged 则明确把 HUD 的实时更新交给蓝图。初值回到 0 时查蓝图 Construct 或默认值是否随后覆盖了 85。测试让状态先于 Widget 到达，再在创建后扣 10，界面应先显示 85、再变成 75。

![Widget 创建时先读取状态快照，之后通过属性事件更新。](/labs/gas-scenarios/hud-updates.svg)

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L39-L44)。

```cpp
// 刚创建的 Widget 主动拉取当前快照，随后再由事件更新。
UIHUDWidget->AddToViewport();

// Set attributes
UIHUDWidget->SetCurrentHealth(PS->GetHealth());
UIHUDWidget->SetMaxHealth(PS->GetMaxHealth());
UIHUDWidget->SetHealthPercentage(PS->GetHealth() / FMath::Max<float>(PS->GetMaxHealth(), 1.f));
```

## 追问

如果绑定期间又到了一次变化，怎样避免较旧的快照覆盖较新的事件？
