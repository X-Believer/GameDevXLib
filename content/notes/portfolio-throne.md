---
title: "Throne｜GAS 动作战斗与生存波次"
subtitle: "用 GAS 管理技能授予与效果，通过数据表、软类引用和显式状态推进生存关卡。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Vince Petrelli"]
keywords: ["GAS_Learning_Throne","UE 5.3","C++","GAS","Gameplay Tags","Data Table","软引用","异步加载","状态机"]
sources: [{"label":"GAS_Learning_Throne","url":"https://github.com/X-Believer/GAS_Learning_Throne"},{"label":"波次推进与异步预加载","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L130"},{"label":"启动数据授予技能","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/DataAssets/StartUpData/DataAsset_StartUpDataBase.cpp#L32-L54"}]
related: ["shuyang-projects","throne-wave-async-readiness","throne-last-wave-boundary","throne-wave-phase-timing"]
---

Throne 是 UE 5.3 的第三人称动作游戏课程项目。玩家在生存关卡里连续迎战多波敌人。一波结束后要留出喘息时间，最后一波打完则进入结算。这些规则写在生存 Game Mode 中，角色技能由 Gameplay Ability System（GAS）管理。

## 一波敌人如何开始

Game Mode 从数据表读取当前波次的敌人配置，以软类引用发起异步加载，并将加载完成的类放进缓存。另一条路径在 Tick 中推进等待、刷怪和结算状态，同时把状态变化广播给监听方。走读时可以把加载速度降下来，检查「刷怪等待时间已到」和「生成所需的类都已加载」何时会分开，以及哪个入口适合检查本波资源是否就绪。

角色的启动 Data Asset 会创建并向 Ability System Component 授予技能规格，配表决定角色拿到哪些能力，具体技能负责执行玩法。波次这边也有相似的分工，数据表描述要刷什么，Game Mode 决定何时刷。

## 简历表述

- 基于 UE 5.3/C++ 与 GAS 实现动作角色技能授予和效果接入，以启动 Data Asset 配置角色能力。
- 实现数据驱动的生存波次、异步预加载和阶段广播，可结合源码说明最后一波边界及加载与计时的协作。
