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

英雄从 SetupPlayerInputComponent、OnRep_PlayerState 两边尝试 BindASCInput。它要同时看到有效 InputComponent、ASC 和未设置的 ASCInputBound，成功后才置位。记录两次入口顺序、绑定对象和本机按键对应的 InputID，再检查拥有端是否已有匹配 Spec。建议分别延后两个依赖做回归，验收每次新 Pawn 都成功绑定一次。

## 追问

如果项目允许在同一 Pawn 上更换 InputComponent，布尔标志还足够吗？
