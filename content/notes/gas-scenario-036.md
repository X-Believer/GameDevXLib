---
title: "高延迟下想立刻看见弹道，如何避免出现两枚弹？"
subtitle: "本地视觉预测和游戏状态预测可以采用不同粒度。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDProjectile::AGDProjectile"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDProjectile.cpp · AGDProjectile::AGDProjectile", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L8"}, {"label": "GDGA_FireGun.cpp · SpawnActorDeferred<AGDProjectile>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L97"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-035", "gas-scenario-037", "gas-9"]
interviewScenario: "有人提议去掉服务端权限判断，让客户端也执行生成代码，以改善操作反馈。请说明双人联机时会出现什么，给出可测试的替代设计。"
---

## 知识点

本地视觉预测和游戏状态预测可以采用不同粒度。复制开启并不会自动把两个独立生成的 Actor 配成一对。

## 参考回答

样例由服务端生成 AGDProjectile，构造函数开启复制并创建 ProjectileMovement。客户端另生成一个实例，收到服务端副本后就可能看到两个。若只想改善视觉反馈，可先生成不参与伤害的本地轨迹，以一次射击标识配对服务端结果，再淡出或校正预测轨迹。让伤害只沿服务端确认的实例结算。模拟延迟、拒绝激活和连续两次开火，分别数可见轨迹、服务端生成次数和目标血量变化。

## 追问

如果预测轨迹已抵达墙面，而权威投射物仍在飞行，你会延迟哪些反馈？
