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

项目的 GetPredictionData_Client 将两段平滑距离设为 92 和 140。参照 UE 5.3 的 SmoothCorrection，可在平滑已启用、起始网格偏移为零的模拟代理上，分别制造 80、110、160 单位的水平校正，记录胶囊位置与网格偏移。预期新偏移的长度分别为 80、92 和 0，再看它随帧收敛。若三例都跳变，先核对代理角色和当前平滑模式。

## 追问

为何每次测试前要先让上一次的网格偏移归零？
