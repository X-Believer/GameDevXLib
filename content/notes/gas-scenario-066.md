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

HeroDied 将 Controller 绑定到定时委托，计时器句柄是局部变量。RespawnHero 在回调当下用 Controller->GetPawn() 取得所谓的旧观察者，接着解除占有并销毁它；这里没有核对它是否仍是原观察者。建议记录这三个阶段的 Pawn 身份，并用提前复活验证旧回调可销毁谁。可按控制器保存可撤销的计时器，或让回调核对预期观察者和本次生命标识，测试重复触发及离场。

## 追问

即使提前路径尝试清了计时器，回调自己还应核对什么对象？
