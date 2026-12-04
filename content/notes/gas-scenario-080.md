---
title: "最大生命翻倍，为什么数值对了而进度条仍停在旧位置？"
subtitle: "进度条是由两个输入共同决定的派生值。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MaxHealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · MaxHealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L152"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-079", "gas-scenario-081", "gas-7"]
interviewScenario: "最大生命从 100 提升到 200，当前生命的最终实际值仍是 50。文字正确显示 50/200，但主 HUD 显示半格。你会在哪两条路径查？"
---

## 知识点

进度条是由两个输入共同决定的派生值。即便只变了分母，也应使 UI 重新计算。世界内状态条和主 HUD 是不同的消费者。

## 参考回答

先沿 `MaxHealthChanged` 分别跟到头顶条和主 HUD。头顶条在这里重新计算 `GetHealth / MaxHealth`。主 HUD 在同一个回调里只收到 `SetMaxHealth`，首次创建时写入的百分比能否更新，还要看具体 UMG 的实现。

给两个入口记下收到的值，确认 200 已经传到主 HUD。然后在当前或最大生命任一项变化时，用手头的最新值重算比例。试验最后检查两件事：文字是 50/200，进度条是 0.25。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-080-zh.svg" width="960" height="320" loading="lazy" decoding="async" alt="当前生命都是 50，最大生命 100 时填充一半，最大生命 200 时填充四分之一。">
  <figcaption>这道题给出的两个最终实际值是 50/100 与 50/200。用同一条断言同时检查数值文字和进度条。</figcaption>
</figure>

## 追问

如何在两项属性跨两个更新到达时避免显示短暂的假满血？
