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

贴着墙角瞄准时，第三人称相机可能已经看见墙后的人，枪口仍在墙边。要判断弹会往哪走，先把相机和枪口当作两个起点，再把生成投射物和投射物飞行分开查。

## 参考回答

样例从武器的 `Muzzle` 插槽发射。取 `CameraBoom` 的位置，沿 `FollowCamera` 的前向量走 `Range`，得到一个远点。`FindLookAtRotation` 把枪口朝向这个点。把这三处画在同一张俯视图上，就能看出相机视线为什么越过了墙，枪口射线却会穿过墙的边缘。

代码用 `AlwaysSpawn` 决定生成时如何处理碰撞。飞行路径是否畅通，仍要看实际碰撞。若设计要求弹朝准星下的可见表面飞，先沿相机视线查询，再让权威端检查从枪口到候选瞄准点的路径。测试时可把枪口一点点移出掩体，观察哪一帧枪口路径先变得畅通。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-037-zh.svg" width="960" height="320" loading="lazy" decoding="async" alt="俯视图。相机方向与枪口方向朝同一远点，枪口射线在远点之前碰到掩体。">
  <figcaption>把相机视线、代码远点与枪口射线画在同一平面。图中枪口路径先经过掩体。</figcaption>
</figure>

## 追问

如果摄像机与枪口分处一扇半掩门的两侧，准星应如何表达“看得到但打不到”？
