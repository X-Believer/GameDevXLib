---
title: "瞬时命中改版：客户端报了一次命中，服务器凭什么采信？"
subtitle: "TargetData 可以运输一次查询结果。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · SpawnActorDeferred<AGDProjectile>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L97"}, {"label": "README.md · ServerSetReplicatedTargetData()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2162"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-041", "gas-scenario-043", "gas-9"]
interviewScenario: "团队要把示例投射物改成即时射线。射手画面显示命中，但目标已靠近移动掩体。怎样定义客户端反馈和最终命中口径？"
---

## 知识点

TargetData 可以运输一次查询结果。可信度、时间基准、允许的误差需要由游戏规则定义。

## 参考回答

先说明当前 FireGun 只在服务端生成投射物，README 将即时射线的示例指向另一个 GASShooter 项目。对于改版，可让客户端先展示瞄准反馈，提交射击序号、方向与候选命中。服务端检查当前装备、射击节奏、起点和射程，按约定时刻重建遮挡关系，再决定是否应用伤害。若支持延迟补偿，明确保留的历史窗口。以移动门作对照，比较不同延迟下射手反馈、服务器判定与扣血次数。

## 追问

如果服务器没有历史碰撞快照，你会怎样向设计师说明移动掩体场景中的取舍？
