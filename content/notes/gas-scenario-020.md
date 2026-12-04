---
title: "同一只小兵出生时，两个效果为何分别用 1 级和 3 级取曲线？"
subtitle: "CharacterLevel 是属性集里的值，FGameplayEffectSpec 的 Level 是创建这一份规格时传进去的参数。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDMinionCharacter::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDMinionCharacter.cpp · AGDMinionCharacter::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L47"}, {"label": "GDCharacterBase.cpp · MakeOutgoingSpec(DefaultAttributes, GetCharacterLevel(), EffectContext)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L308"}, {"label": "GDCharacterBase.cpp · MakeOutgoingSpec(GameplayEffect, GetCharacterLevel(), EffectContext)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L327"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-019", "gas-scenario-021", "gas-1"]
interviewScenario: "一只小兵出生时 CharacterLevel 为 1。第一个默认属性效果把它改为 3，并用按效果等级查表的曲线设 MaxMana。紧接着启动效果也用同一条曲线。为什么第一次可能取 1 档，第二次却取 3 档？"
---

## 知识点

CharacterLevel 是角色属性。每份 FGameplayEffectSpec 也带有自己的 Level，读取曲线时使用该份规格的等级。创建时间能让两者暂时持有不同值。

## 参考回答

沿服务器上的小兵 BeginPlay 观察。InitializeAttributes 把当时的 GetCharacterLevel()，也就是 1，传给 MakeOutgoingSpec，接着才应用效果。效果即便写入 3，也没有重建自己的 Level。同一份规格里按效果等级取值的修改仍查 1 档。随后 AddStartupEffects 再读角色等级并创建规格，这时就可能用 3。

把两档临时设置成容易辨认的 100 和 300。在两个创建点分别记属性、所传 Level 和曲线结果。如果初始化必须用 3，先得到出生等级，再明确传入创建参数。

## 追问

如果两份 Spec 中途都由同一个工厂预先建好，再依次应用，还能预期第二份自动变成 3 级吗？
