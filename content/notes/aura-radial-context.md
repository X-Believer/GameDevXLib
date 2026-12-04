---
title: "奥术碎片的伤害原点，为什么需要第 20 个标志位？"
subtitle: "跟读 Arcane Shards 第 11 节，再对照学习仓库里从能力默认值到网络序列化的路径。"
kind: "课程对读"
group: "Aura · Arcane Shards"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "GAS Aura RadialDamageOrigin SerializeBits EffectContext Arcane Shards"
status: "字幕与提交对读"
sources: [{"label": "本节随附的课程提交", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c415b295a43d96a5340ee36c49eaabbe0f1cc97a"}, {"label": "学习仓库 · 参数构造", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87"}, {"label": "学习仓库 · 网络掩码", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91"}]
---

在 Aura 里，玩家点地释放奥术碎片，技能可以在几个不同的位置造成范围伤害。想象两枚碎片落得很开，一只敌人只在左侧碎片的外半径内。用这只敌人检查，左右两次计算可以取同一份技能半径设置，但每次都需要自己的落点。`GameplayEffectContext` 随这次伤害传递这些数据，技能资产则提供可复用的默认值。先在图上标出两枚碎片的位置，再读位标志和序列化，就能看出丢掉某个字段会改变哪一次命中。

## 一根碎片留下哪四项信息？
本节英文字幕共 270 条，最后一个时间码为 19:29.270。开头讨论的情形是多枚碎片分别落地，每次计算都需要当前碎片的命中原点。两枚碎片可以共享技能默认的内、外半径，却不应共享世界坐标。项目在构造参数时写入开关、两个半径和本次调用给出的原点。效果上下文把这四项信息继续传给伤害计算。面试时可以让对方画出两个落点，并指出哪三个字段允许相同。[参数构造](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87)

## 为什么掩码宽度是 20？
后半段课程介绍了按需写入四项数据的协议。先检查本次伤害是否属于范围伤害，再决定哪些字段有值。字幕讲到使用第 16、17、18、19 位，随后口述的位数容易造成差一错误。学习仓库实际使用 `Ar.SerializeBits(&RepBits, 20)`。从 0 开始编号时，覆盖索引 19 必须写满 20 位。传输的是一组标志；浮点半径和向量在后面按标志另行序列化。[掩码写入](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91) · [按位读取](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L175-L190)

## 如何让这个错误一定暴露？
本站建议先做一次收发端往返测试。将开关置真，半径分别设为 100 和 300，原点设为 (50, 20, 0)。检查收发端四项是否相等，然后把原点改成世界零点再重复。只测零点会让缺失的最高位与默认值看起来相同。进一步将目标放到半径 200，令基础伤害 80、最低伤害 0、线性指数 1；排除遮挡与其他抗性后，中间距离的预期基础分量为 40。前一个测试查序列化，后一个查距离曲线，各自有单独的失败条件。本节附带的 Git 提交与学习仓库的最终版本分别链接，以上两组输入是本站设计的验证例。
