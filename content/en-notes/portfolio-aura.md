---
title: "Aura | GAS progression and checkpoint saves"
subtitle: "Connect RPG ability eligibility, levels, and slots to a checkpoint save built from live gameplay state."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["GAS_Learning_Aura","UE 5.3","C++","GAS","Gameplay Tags","PlayerState","SaveGame","serialization"]
sources: [{"label":"GAS_Learning_Aura","url":"https://github.com/X-Believer/GAS_Learning_Aura"},{"label":"Ability eligibility and status transitions","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L334"},{"label":"Checkpoint progress and ability snapshot","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L212-L260"},{"label":"Save-game schema","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81"}]
related: ["shuyang-projects","aura-ability-eligibility","aura-save-ability-loadout","aura-checkpoint-transform"]
---

In this UE 5.3 RPG course project, a player who saves at a checkpoint should return with the same ability levels and equipped slots. That requirement ties runtime ability progression to the data the game writes to disk.

## From level-up to the next load

When the character reaches the required level, the Ability System Component reads its ability data, grants a spec, and marks it eligible. Spending a point unlocks or levels the ability according to its current state. At a checkpoint, the game saves the spawn tag, level, XP, and attributes. The authority also copies the ability tag, level, slot, status, and type into the SaveGame record. An unlocked but unequipped ability is a useful case to trace because it shows which fields the menu needs to recover the same result after loading.

## Résumé highlights

- Implemented GAS ability eligibility, unlocks, and upgrades in a UE 5.3 C++ RPG course project using Gameplay Tags for identity and state.
- Persisted checkpoint progress and loadouts across sessions, with clear data boundaries between PlayerState, the Ability System Component, and SaveGame.
