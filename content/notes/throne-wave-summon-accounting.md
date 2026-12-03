---
title: "召唤物还在场上，为什么系统已经开始结算下一波？"
subtitle: "用一个三只常规敌人加一只召唤物的例子，跟踪本波生成配额与当前在场数量。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne 生存模式 敌人召唤 波次 计数 OnDestroyed RegisterSpawnedEnemies"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 登记额外生成的角色","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21"},{"label":"个人实现 · 记录成功生成数量","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187"},{"label":"个人实现 · 补充与清波判定","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

假设这一波规定生成三只常规敌人，其中一只会再召出帮手。设计上希望常规敌人的配额仍是三只，同时要求玩家清完召唤物才能过关。现在，单用一个“敌人数量”已经无法回答所有问题。

## 这两个计数何时变化？

常规敌人成功生成后，会消耗本波的生成配额，还会计入活跃敌人。额外召出的角色通过 RegisterSpawnedEnemies 登记销毁回调，只增加活跃数。任一登记的角色销毁后，先减活跃数；若常规配额尚未用尽，就尝试补充；若配额用尽且活跃数已归零，才进入清波。[个人实现 · 登记额外生成的角色](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21) · [个人实现 · 记录成功生成数量](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187) · [个人实现 · 补充与清波判定](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209)

## 四次销毁，在哪一次结算？

设常规配额为 3，已生成 2 只常规敌人，此时新增 1 只召唤物。在本文的小型计数模型中，登记后的状态是“累计常规 2，在场 3”。第一次销毁后补上最后 1 只常规敌人，状态变成 3、3。随后三次销毁依次得到 3、2，3、1，3、0，直到第四次才满足清波。已用独立脚本核对这组算例，未在此处运行 UE 对局。若你希望召唤也消耗总预算，恰好可以从“登记时改哪个数”这一处开始修改规则。

## 一次登记可否被重复执行？

个人实现使用 AddUniqueDynamic 绑定回调，但计数递增在后面独立执行。若同一实例被调用方传入两次，回调去重不能保证计数也去重。验证时可以单独测试“两个不同的召唤物”和“同一个召唤物登记两次”。这两个输入的数组长度相同，期望的在场人数不同。需要允许重试的接口，应明确用什么身份识别已经登记的对象。[个人实现 · 登记额外生成的角色](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)

阅读定位为 Survival Game Mode 第 11 节 03:32 至 04:39 的销毁计数（字幕至 06:03）、第 12 节 04:06 附近的配额判断（至 07:51）以及第 14 节 01:41 至 03:07 的召唤登记（至 05:55）。

