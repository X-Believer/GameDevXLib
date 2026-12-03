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
interviewScenario: "本地重绑方案为同一个角色创建新的 InputComponent，再调用 SetupPlayerInputComponent。移动轴已恢复，ASC 也有效，所有能力键却失灵。怎样验证旧的绑定标志？"
---

## 知识点

布尔值只能回答是否曾成功绑定。它没有标识当时是哪一个输入组件，也不能说明该对象仍是当前组件。

## 参考回答

给首次绑定和组件替换后的第二次调用分别打印 InputComponent 地址和 ASCInputBound。对同一个角色对象，第一次成功后标志为真，第二次会跳过 GAS 绑定，而轴绑定仍在 SetupPlayerInputComponent 中执行。若产品需要支持组件替换，可记录已绑定组件并在对象变化时办理解除、重绑。对同一组件连续调用两次以及替换一次分别计数，避免同时留下两份回调。

## 追问

为什么每次进入 SetupPlayerInputComponent 就盲目把标志清零也不够？
