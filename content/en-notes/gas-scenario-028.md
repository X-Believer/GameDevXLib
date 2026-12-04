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
interviewScenario: "An automatic-fire extension starts with 20 rounds. The client predicts three shots, shows 17 and later gets an earlier server update with 18. The server can also reject the last shot. How would you explain and test the jump?"
---

## Concepts

A client predicts spending ammo, the server accepts or rejects each shot, and magazine replication may arrive later. OwnerOnly identifies the receiver. Whether 18 is stale depends on which shots the server accepted and how many of the client's predicted shots still await a result.

## Suggested answer

The sample uses CommitAbility to start firing. An automatic magazine would be an extension. The README describes gating magazine replication to the owner in PreReplication while a firing tag is present, avoiding early updates stomping a local prediction during a burst, and resuming after release. The server still validates the ammo for each shot and owns the final count.

Give the first three inputs sequence numbers. Log which were accepted and the resulting ammo on the server, then log replication arrival and firing-tag changes on the owner. Eighteen could be an earlier count or a correct result after rejected shots. Test release, interruption and rejection of the last shot to verify that the final count converges in each case.

## Follow-up

What must happen if death or switching weapons ends the firing state early?
