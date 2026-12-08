---
title: "Why the Aura Stays Missing After Load Even When the Passive Icon Appears"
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

When a player reports that their aura disappeared after loading a save, a fast first check separates passive gameplay behavior from visual rendering: did the passive effect itself drop off, or did only the particles fail to show up? A menu icon, a running ability, and a Niagara component are typically owned by separate code paths, so a visible icon after load does not prove the ability is inactive, nor does it confirm the visual component received the right initial state.

<span id="should-this-passive-be-running" aria-hidden="true"></span>

## Separate Grant Paths Before Tracing Visuals


In an Aura-style setup, loading a saved passive selects the grant path based on its type and equipped status. An equipped passive goes through `GiveAbilityAndActivateOnce`, whereas a learned but unequipped passive goes through `GiveAbility`. When a passive is learned yet unequipped, seeing it in the menu without an aura around the character is expected behavior rather than a bug. Recording passive type, equipped status, and actual activation on the same log line helps verify whether the ability is supposed to be running in the first place. [Granting abilities by saved type and status](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46)

<span id="who-lights-the-effect-if-the-ability-is-already-active" aria-hidden="true"></span>

## Who Turns on the Visual Once the Ability Is Running?

Once the ability is active and the aura still does not appear, attention shifts to how the visual component catches up on its initial state. The passive Niagara component looks for the ASC during `BeginPlay`: if the ASC is already available, it subscribes to future visual changes first and then calls `ActivateIfEquipped`; if the ASC is not ready yet, it waits for the character's ASC registration notification before performing both steps. The catch-up check expects startup abilities to have been granted and looks up equipped status using the component's own `PassiveSpellTag`, giving a component that registered after an earlier activation a way to determine its initial appearance [Registering the Niagara component with the ASC](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L16-L37) ·. [Restoring visuals from equipped status](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L55-L65)

<span id="reverse-the-initialization-order" aria-hidden="true"></span>

## Trace Initialization Order With Two Save States

To inspect timing and ordering more closely, save the same passive in two states: equipped and unlocked but unequipped. For each save, log the ability grant, component registration, and `ActivateIfEquipped`, capturing whether ability data is ready, whether the tag matches, and whether the particles activate, then sort the entries chronologically.

If the catch-up check runs before ability data is ready, trace forward to find which later notification is responsible for refreshing that visual state. Only after data readiness and event ordering line up is it worth inspecting the Niagara asset itself, which helps avoid chasing visual assets prematurely. These steps represent a suggested verification workflow.

This write-up focuses on visual initialization, aligning with the English captions for Checkpoints, lesson 11—distinguishing passive grants near 06:23, discussing visual activation around 22:56–26:57, and running through 29:42—while the companion loadout article covers the saved fields.
