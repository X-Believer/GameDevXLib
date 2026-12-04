---
title: "远端角色小幅校正看起来平滑，大幅校正却瞬移"
subtitle: "网络平滑处理的是观察端胶囊与可见网格之间的偏移。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDCharacterMovementComponent::GetPredictionData_Client MaxSmoothNetUpdateDist NoSmoothNetUpdateDist"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetPredictionData_Client", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L59"}, {"label": "GDCharacterMovementComponent.cpp · MaxSmoothNetUpdateDist = 92.f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L68"}, {"label": "GDCharacterMovementComponent.cpp · NoSmoothNetUpdateDist = 140.f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L69"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-063", "gas-scenario-065", "gas-11"]
interviewScenario: "在同一地面场景给远端角色安排三次水平位置校正。观察者看到一次平滑过渡、一次像是被拉近、一次直接跳到新位置。怎样把模型平滑和服务器定位分开？"
---

## 知识点

网络平滑处理的是观察端胶囊与可见网格之间的偏移。它可以改变视觉过渡，并不改写服务端下一次接受的位置。

## 参考回答

在观察者客户端同时记录胶囊位置和可见网格的偏移。项目在 `GetPredictionData_Client` 把两段距离设成 92 和 140。给同一个已启用平滑的模拟代理分别制造 80、110、160 单位的水平校正，每次从零网格偏移开始。

参照 UE 5.3 的 `SmoothCorrection`，第一组网格偏移起始长度应为 80，第二组限制到 92，第三组直接清零。前两组再记几帧，看偏移如何收敛。若观测中三组一开始都没有偏移，先核对代理角色和当前平滑模式，再回头检查位移数据。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-064-zh.svg" width="960" height="320" loading="lazy" decoding="async" alt="三组胶囊水平校正分别为 80、110、160，网格的起始偏移长度对应 80、92、0。">
  <figcaption>同一次校正，在日志里分别记录胶囊位置和可见网格的补偿量。</figcaption>
</figure>

## 追问

为何每次测试前要先让上一次的网格偏移归零？
