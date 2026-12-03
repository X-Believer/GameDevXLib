---
title: "准星越过墙角，为什么投射物仍从侧面撞墙？"
subtitle: "第三人称视线与枪口位置存在视差。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ESpawnActorCollisionHandlingMethod::AlwaysSpawn"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · UKismetMathLibrary::FindLookAtRotation(Start, End)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L83"}, {"label": "GDGA_FireGun.cpp · ESpawnActorCollisionHandlingMethod::AlwaysSpawn", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L95"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-036", "gas-scenario-038", "gas-9"]
interviewScenario: "第三人称摄像机看得到敌人，枪口贴着掩体。结合项目代码画出开火方向，并解释怎样验证近距离瞄准。"
---

## 知识点

第三人称视线与枪口位置存在视差。出生时的碰撞处理与后续飞行的可达路径是两个判断。

## 参考回答

起点取武器 Muzzle 插槽，终点取 CameraBoom 的组件位置，加上 FollowCamera 的前向量乘 Range。FindLookAtRotation 让弹从枪口指向该远点。这里没有查询屏幕准星下第一个可见表面，AlwaysSpawn 也不保证前方畅通。调试时同时画摄像机视线、代码里的远点和实际枪口射线。若要瞄准可见表面，可先查询相机视线，再让权威端检查枪口到候选瞄准点是否被遮挡。

## 追问

如果摄像机与枪口分处一扇半掩门的两侧，准星应如何表达“看得到但打不到”？
