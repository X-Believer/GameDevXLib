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

在 UE 5.3 动作课程项目 Throne 的生存关卡中，玩家需要连续应对多波敌人的进攻，每波结束后留有一段喘息间隔，直至击退最后一波进入结算。整套战斗架构清晰地拆分为两层：生存 Game Mode 负责把控波次的推进节奏与状态流转，而角色技能则交由 Gameplay Ability System（GAS）统一管理。

<span id="一波敌人如何开始" aria-hidden="true"></span>

## 波次驱动与异步资源加载

在生存模式中，配置与执行逻辑保持了明确的职责边界。在技能模块里，角色通过启动 Data Asset 创建技能规格（Ability Spec）并授予给 Ability System Component——配表决定角色拥有哪些能力，具体的 Ability 负责执行实际玩法；波次推进同样遵循这一思路，由数据表描述每一波需要生成的敌人类型，而 Game Mode 决定具体的触发时机。

当新的一波开启时，Game Mode 会并行推进两条执行路径：

* **异步资源预加载**：根据当前波次从数据表读取对应的敌人配置，提取其中的软类引用（Soft Class Reference）发起异步加载请求，并在加载回调完成后将生成的类存入本地缓存，避免刷怪瞬间引发卡顿。
* **状态机与 Tick 推进**：另一条路径在 Tick 中持续推进等待、刷怪与结算等不同阶段，并将状态变化及时广播给外部监听方（如 UI 或关卡事件）。

在代码走读与排查时，可以刻意调低资源加载速度来验证边界条件：当「刷怪等待时间已到」与「生成所需的类都已加载」这两个条件在时间轴上发生错位时，就能直观地观察到两者是如何分离的，并借此定位在哪个入口检查本波资源是否就绪最为稳妥。

<span id="简历表述" aria-hidden="true"></span>

## 简历项目描述参考

若要在技术简历中提炼该项目的核心工程实践，可从以下两个维度展开：

* 基于 UE 5.3/C++ 与 GAS 实现动作角色技能授予和效果接入，以启动 Data Asset 配置角色能力。
* 实现数据驱动的生存波次、异步预加载和阶段广播，可结合源码说明最后一波边界及加载与计时的协作。
