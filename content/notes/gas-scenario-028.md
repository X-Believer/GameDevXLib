---
title: "按住自动开火时，弹数为何会从 17 跳回 18？"
subtitle: "拥有者预测、属性复制和权威确认处在不同时间。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGSWeapon::PreReplication UGDGA_FireGun::ActivateAbility"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · AGSWeapon::PreReplication", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L623"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::ActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L25"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-027", "gas-scenario-029", "gas-9"]
interviewScenario: "扩展需求：拥有者本地预测扣弹，服务端回传弹匣状态。松手后还要把最终弹数对齐，怎么排查这次回跳？"
---

## 知识点

拥有者预测、属性复制和权威确认处在不同时间。OwnerOnly 限制接收者，无法保证到达的状态比本地预测更新。

## 参考回答

本地示例以 CommitAbility 开始开火，未实现自动弹匣。README 的高级方案在 PreReplication 中依据 firing 标签控制主、副弹匣复制，避免连发期间较早的同步值覆盖本地预测。记录每枪本地扣数、服务端接受数、标签开始/结束以及复制恢复后的值。保持服务端独立校验弹数，松手或中断后确认最终状态；把服务端拒绝最后一枪也加入测试。

## 追问

玩家死亡或切枪使 firing 状态提前结束时，怎样避免弹匣一直不同步？
