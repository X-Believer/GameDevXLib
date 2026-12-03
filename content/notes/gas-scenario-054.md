---
title: "自己能看见 HUD，新加入的观察者却看不到头顶血条"
subtitle: "屏幕 HUD 属于本地 PlayerController。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerController::CreateHUD AGDHeroCharacter::InitializeFloatingStatusBar AGDPlayerState::HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · AGDPlayerController::CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::InitializeFloatingStatusBar", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L240"}, {"label": "GDPlayerState.cpp · AGDPlayerState::HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-053", "gas-scenario-055", "gas-11"]
interviewScenario: "同时观察拥有者的屏幕 HUD 与另一客户端看到的英雄头顶血条。为何服务端角色已经存在，两套界面仍可能有一套尚未建立？"
---

## 知识点

屏幕 HUD 属于本地 PlayerController。世界空间位置上的状态条也由各客户端为可见角色创建，两者有独立的引用和就绪条件。

## 参考回答

CreateHUD 只在本地玩家控制器上创建一次，还要求 UI 类和 PlayerState 有效。英雄的 InitializeFloatingStatusBar 另查 ASC、本机控制器和状态条类，并在绑定后读取当前生命与法力。给两个入口分别打点，记录第一次失败的条件及 OnRep_PlayerState 是否重试。新加入客户机应同时看见当前读数和随后的变化。

## 追问

若初值正确但永远停在首次读数，下一处应检查哪条属性回调？
