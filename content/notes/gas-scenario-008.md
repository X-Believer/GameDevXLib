---
title: "不换 Pawn，只重建输入组件，为什么技能键全丢了？"
subtitle: "布尔值只能回答是否曾成功绑定。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::BindASCInput ASCInputBound true"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::BindASCInput", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L313"}, {"label": "GDHeroCharacter.cpp · ASCInputBound = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L321"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-007", "gas-scenario-009", "gas-1"]
interviewScenario: "本地玩家不更换 Pawn，但按键配置流程替换了 InputComponent，并重新跑 SetupPlayerInputComponent。移动成功，冲刺、跳跃等绑定到 ASC 的能力键都失灵。为什么 ASCInputBound 还会显示已绑定？"
---

## 知识点

设置移动轴和建立技能绑定，会写进某个具体的 InputComponent。ASCInputBound 保存是否已经成功绑定过的布尔值。组件替换时，两者会指向不同的生命周期。

## 参考回答

样例在 SetupPlayerInputComponent 和 OnRep_PlayerState 都尝试 BindASCInput，谁先凑齐 ASC 和有效组件就绑定，然后置 ASCInputBound。替换组件后，移动输入写进新对象，而 BindASCInput 因标志为真跳过。支持换组件时，可以记录上次建立技能绑定的组件。对象确实变化后，在必要处移除旧绑定并给新对象建立一份。

给每次 Setup 与 BindASCInput 记组件对象标识、布尔状态、注入的技能绑定计数。连续两次调用同一个组件应只建一份，再给新组件调用时它也要刚好得到一份。把旧组件保留到测试结束，有助于查重复触发。

## 追问

为什么每次进入 SetupPlayerInputComponent 就盲目把标志清零也不够？
