---
title: "Why can predicted ammo jump from 17 back to 18 during automatic fire?"
subtitle: "Owner-only replication chooses recipients."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGSWeapon::PreReplication UGDGA_FireGun::ActivateAbility"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · AGSWeapon::PreReplication", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L623"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::ActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L25"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-027", "gas-scenario-029", "gas-9"]
interviewScenario: "Extension: the owner predicts ammo use while the server replicates clip state. How do you diagnose the jump and converge after release?"
---

## Concepts

Owner-only replication chooses recipients. It does not make an arriving server sample newer than every locally predicted shot.

## Suggested answer

The local sample starts firing with CommitAbility and has no automatic clip implementation. The advanced README example gates primary and secondary clip replication in PreReplication using a firing tag, preventing older updates from overwriting the owner during a burst. Log predicted decrements, accepted server shots, tag transitions, and the first reconciled value after firing ends. The server still checks its own rounds. Test release, interruption, and a rejected final shot.

## Follow-up

What must happen if death or switching weapons ends the firing state early?
