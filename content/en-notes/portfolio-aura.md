---
title: "Aura: UE5.3 GAS Ability Lifecycle and Checkpoint Persistence"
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

Aura (repository: GAS_Learning_Aura) is a UE5.3 C++ RPG learning project developed by Shuyang Xing while following Stephen Ulibarri’s course. Focusing strictly on behaviors traceable within the source code, this overview examines a specific persistence scenario: after saving at a checkpoint and reloading the map, the system restores not only active or equipped skills, but also abilities that were unlocked yet left unequipped, ensuring complete state recovery across sessions.

<span id="from-level-up-to-the-next-load" aria-hidden="true"></span>

## Ability Progression and Save Boundaries

When a character reaches the required level for an ability, the Ability System Component (ASC) grants the corresponding Gameplay Ability Spec based on the ability data asset and tags it as Eligible. Spending skill points subsequently unlocks the ability or increments its level according to its current status. Upon reaching a checkpoint, the save logic records player level, experience, attributes, and the player start tag. Simultaneously, the authority iterates through all granted ability specs, extracting each ability's tag, level, input slot, status tag, and type into a SaveGame snapshot. This architecture establishes clear boundaries between runtime states in PlayerState and the ASC versus serialized data in SaveGame, guaranteeing that raw values and tags alone can reconstruct the skill menu state upon reload.

> **Source-reading note:** Restoration here rebuilds ability specs, levels, statuses, and slots; it does not serialize an in-flight ability execution stack. `FSavedAbility` also stores the `GamePlayAbility` class, so rebuilding still depends on the corresponding ability classes and data assets.

<span id="résumé-highlights" aria-hidden="true"></span>

## Resume Highlights


Implemented GAS ability eligibility, unlocking, and leveling mechanics in a UE5.3 C++ RPG learning project, utilizing Gameplay Tags to define ability identities and state transitions.

Built checkpoint progression and ability loadout persistence, defining clear data boundaries across PlayerState, ASC, and SaveGame.
