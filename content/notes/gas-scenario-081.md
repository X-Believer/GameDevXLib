---
title: "血条偶尔变成 NaN，先修 UI 还是属性？"
subtitle: "除零是展示边界，最大值何时可用是模型边界。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · SetHealthPercentage(Health / GetMaxHealth())", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L180"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-080", "gas-scenario-082", "gas-7"]
interviewScenario: "测试关卡把最大生命初始化延后一帧，并让当前生命变化回调提前到达。头顶条出现闪烁或 NaN。你怎样保证画面与游戏逻辑各自可靠？"
---

## 知识点

除零是展示边界，最大值何时可用是模型边界。显示保护应覆盖所有计算路径。游戏若必须有正最大值，还应在初始化或属性规则中保持不变量。

## 参考回答

CreateHUD 初始比例用 Max(max,1)，PlayerState 的头顶条分支却直接除以最大值。记录角色、原始两项值和触发的 setter，找出未保护路径。UI 对分母不合法时可统一显示空值或零，并检查有限值，模型按设计明确何时允许最大值为零。用 max=0、max 后到、生命归零三组验证，不把显示归零误判为死亡。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L179-L181)。

```cpp
// 这条头顶血条更新路径直接除以 MaxHealth，和本机 HUD 初始化路径有别。
{
    HeroFloatingStatusBar->SetHealthPercentage(Health / GetMaxHealth());
}
```

## 追问

如果 0 表示这个单位根本没有生命组件，外部 UI 应隐藏还是显示空条？
