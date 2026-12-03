---
title: "The passive skill icon survived the reload. Why is its aura missing?"
subtitle: "An icon, a running passive ability and a Niagara effect each have their own restoration path."
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS passive ability Niagara load save GiveAbilityAndActivateOnce ActivateIfEquipped"
status: "课程字幕与个人实现对读"
related: ["aura-save-ability-loadout"]
sources: [{"label": "Granting abilities by saved type and status", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46"}, {"label": "Registering the Niagara component with the ASC", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L16-L37"}, {"label": "Restoring visuals from equipped status", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L55-L65"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"}, {"label": "Instructor's lesson commit", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/78f19b6ce40621066a7e1cea21c63a8ddc4a0e79"}]
---

A player reports that their aura disappeared after loading a save. Ask whether the passive gameplay effect also disappeared or only the particles. A menu icon, a running ability, and a Niagara component each have a different owner.

## Should this passive be running?

Aura chooses how to grant the saved ability from its type and status. An equipped passive goes through `GiveAbilityAndActivateOnce`. A learned but unequipped passive goes through `GiveAbility`. In that second case the player should see the skill in the menu without an aura around the character. Record passive type, equipped status and actual activation on the same line. [Granting abilities by saved type and status](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46)

## Who lights the effect if the ability is already active?

The passive Niagara component looks for the ASC during `BeginPlay`. If the ASC exists, the component subscribes to future visual changes and calls `ActivateIfEquipped` to catch up. If the ASC is not ready, it waits for the character's ASC registration notification before doing both. The catch-up check requires startup abilities to have been given and looks up equipped status with the component's own `PassiveSpellTag`. This gives a component that missed the original activation a way to establish its initial appearance. [Registering the Niagara component with the ASC](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L16-L37) · [Restoring visuals from equipped status](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L55-L65)

## Reverse the initialization order

Save the same passive in two states, equipped and unlocked but unequipped. For each save, log the ability grant, the component registration and `ActivateIfEquipped`. Record whether ability data is ready, the tag matches, and the particles actually activate. If the initial check ran too soon, find the later notification that should refresh it. Once the data and ordering are correct, inspect the Niagara asset.

The English captions for *Checkpoints*, lesson 11, distinguish passive grants near 06:23 and discuss visual activation around 22:56–26:57. They end at 29:42. The companion loadout article follows the saved fields.
