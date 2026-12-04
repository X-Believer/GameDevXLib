---
title: "同一按键在首次进服无效，重生后却能放技能"
subtitle: "移动输入与 ASC 技能输入走不同通道。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::BindASCInput AGDHeroCharacter::SetupPlayerInputComponent AGDCharacterBase::AddCharacterAbilities"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::BindASCInput", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L313"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::SetupPlayerInputComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L60"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-052", "gas-scenario-054", "gas-11"]
interviewScenario: "客户端首次进入时可以移动但按技能键没反应，下一次出生就正常。如何区分没有绑定输入和没有拿到技能？"
---

## 知识点

移动输入与 ASC 技能输入走不同通道。组件可用、输入表就绪和服务端授予能力是三个可独立观察的条件。

## 参考回答

玩家已经能移动，先查按键有没有通过新 Pawn 的技能绑定送进 ASC。英雄在 `SetupPlayerInputComponent` 和 `OnRep_PlayerState` 都尝试 `BindASCInput`，哪个入口先同时拿到有效的 `InputComponent` 和 ASC，就建立绑定并置 `ASCInputBound`。记下两个入口的实际执行顺序和使用的组件标识。

+若确实绑定了，再在拥有端顺着这个按键对应的 `InputID` 查 Spec。测试时可以分别让输入组件和 `PlayerState` 晚到一次，再重生做对照。理想结果是每个新 Pawn 都只绑定一次，获得相应 Spec 后才会响应技能输入。

## 追问

如果项目允许在同一 Pawn 上更换 InputComponent，布尔标志还足够吗？
