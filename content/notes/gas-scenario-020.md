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
interviewScenario: "给一只测试小兵预置 CharacterLevel=1。在瞬时 DefaultAttributes 里把角色等级设为 3，同时用一条按效果等级取值的曲线设置 MaxMana。随后施加的启动效果也使用这条曲线。为什么两份 Spec 可能读出不同档位？"
---

## 知识点

CharacterLevel 是属性集里的值，FGameplayEffectSpec 的 Level 是创建这一份规格时传进去的参数。写入角色等级并不会回头改写已经创建的 Spec。

## 参考回答

沿小兵 BeginPlay 在服务器逐步走。InitializeAttributes 先读 GetCharacterLevel()，将 1 传给 MakeOutgoingSpec，再应用这份效果。即使它把角色属性改成 3，其余按该 Spec 等级评估的幅度仍用 1。接下来的 AddStartupEffects 再创建一份 Spec，此时重新读到 3。可以把曲线两档暂设成 100 和 300，在两次创建点分别记下角色等级、Spec 等级和评估幅度。若初始化就应使用 3，应先确定出生等级或明确传入它，而不要依赖同一个效果的修改器顺序。

## 追问

如果两份 Spec 中途都由同一个工厂预先建好，再依次应用，还能预期第二份自动变成 3 级吗？
