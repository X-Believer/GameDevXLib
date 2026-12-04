---
title: "管理员提前复活了英雄，旧的重生计时器却把新英雄销毁"
subtitle: "计时器记住的控制器和它回调时占有的 Pawn 并非同一个生命周期。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGASDocumentationGameMode::HeroDied OldSpectatorPawn"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24"}, {"label": "GASDocumentationGameMode.cpp · APawn* OldSpectatorPawn = Controller->GetPawn()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L75"}, {"label": "GASDocumentationGameMode.cpp · OldSpectatorPawn->Destroy()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L77"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-065", "gas-scenario-067", "gas-11"]
interviewScenario: "设计新增提前复活。玩家死亡两秒后已接管新 Pawn，第五秒又被替换一次。怎样证明是过期的服务器回调？"
---

## 知识点

计时器记住的控制器和它回调时占有的 Pawn 并非同一个生命周期。一次有效的死亡排程可能在稍后的新生命中变成过期请求。

## 参考回答

先在三个时刻记下同一个 `Controller` 当前控制的对象。`HeroDied` 排定定时器时，控制器还指向观察者 A。两秒后，新增的提前复活已经让它接管英雄 B。到第五秒，旧的 `RespawnHero` 调用 `Controller->GetPawn()`，拿到的就是 B。它接着解除占有并销毁对象，代码没有核对这是不是原来那名观察者。

按控制器保存可撤销的计时器句柄，可以在提前复活时取消排程。回调还可以核对预期观察者和本次生命标识。除了提前复活，复测重复通知和玩家离场，确认旧排程不会影响另一轮生命。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-066-zh.svg" width="960" height="320" loading="lazy" decoding="async" alt="时间轴从死亡后的观察者 A 开始，2 秒控制器接管英雄 B，5 秒旧回调查询并销毁 B。">
  <figcaption>排程记住的是控制器，第 5 秒才从它读取当前 Pawn。</figcaption>
</figure>

## 追问

即使提前路径尝试清了计时器，回调自己还应核对什么对象？
