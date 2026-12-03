---
title: "重生后基础回复效果没回来，再补一次又出现叠加"
subtitle: "英雄的 ASC 跨 Pawn 存活。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddStartupEffects RemoveActiveEffectsWithTags bStartupEffectsApplied AGDHeroCharacter::PossessedBy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddStartupEffects", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L315"}, {"label": "GDCharacterBase.cpp · RemoveActiveEffectsWithTags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L248"}, {"label": "GDAbilitySystemComponent.h · bStartupEffectsApplied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDAbilitySystemComponent.h#L21"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-072", "gas-scenario-074", "gas-11"]
interviewScenario: "你把一个持续回复 GE 同时放入 StartupEffects 并标记死亡移除。首次出生有效，第二次出生消失。应修改哪项生命周期策略？"
---

## 知识点

英雄的 ASC 跨 Pawn 存活。按该 ASC 只应用一次的启动效果，与按每条生命移除和重建的效果，有不同的重入条件。

## 参考回答

Die 按 Effect.RemoveOnDeath 清理活动 GE，AddStartupEffects 在 bStartupEffectsApplied 为真时直接返回。同一个 PlayerState ASC 再占有新 Pawn 时仍会受到门控。建议对两个出生记录 ASC 身份、该效果句柄、移除数量及启动标志，再按设计明确它是跨生命保留还是每次重建。若选择重建，只恢复指定效果并检查重复占有时不叠加。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L317-L320)。

```cpp
// ASC 标记仍为真时会提前返回，需先明确重生时哪些状态应该重建。
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() || AbilitySystemComponent->bStartupEffectsApplied)
{
    return;
}
```

## 追问

为何直接把 bStartupEffectsApplied 全局清零，可能让其他持久增益叠两层？
