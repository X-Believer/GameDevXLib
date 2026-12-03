---
title: "Range 设为 1000，为什么不能据此保证飞行满十米就消失？"
subtitle: "瞄准用的距离、沿轨迹走过的距离和 Actor 存活时间分别定义了不同规则。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation Range float AGDProjectile::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Projectile->Range = Range", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L100"}, {"label": "GDProjectile.h · float Range;", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDProjectile.h#L20"}, {"label": "GDProjectile.cpp · AGDProjectile::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L19"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-038", "gas-scenario-040", "gas-9"]
interviewScenario: "策划把射程改到 1000 个 UE 距离单位，想用它限制对战中的最远命中距离。仅审查原生代码，你能证明射程限制在哪里生效吗？"
---

## 知识点

瞄准用的距离、沿轨迹走过的距离和 Actor 存活时间分别定义了不同规则。

## 参考回答

FireGun 用 Range 算瞄准远点，也把它赋给投射物。AGDProjectile 将字段暴露给蓝图，原生 BeginPlay 只调用父类，单凭这些代码不能确认谁执行了超距销毁。继续检查实际 ProjectileClass 的蓝图和碰撞路径，在服务器记录发射点、路径长度、命中与销毁时机。若要新增硬限制，先约定是离起点的直线距离还是累积路程，再用不同速度和弯曲轨迹验证边界。

## 追问

如果投射物在半程改变速度，仅用初速度推算的 lifespan 会得到什么误差？
