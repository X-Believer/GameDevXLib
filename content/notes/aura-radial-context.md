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

<span id="一根碎片留下哪四项信息" aria-hidden="true"></span>

## 一枚碎片要带走哪些信息？

在 Aura 中，玩家点击地面施放奥术碎片时，技能可能围绕多个不同位置造成范围伤害。设想两枚碎片落在相隔较远的位置，只有左侧碎片的半径外缘覆盖到一名敌人；此时两次伤害计算可以使用相同的技能半径配置，但每一次计算都必须拿到各自对应的碎片落点。

技能资产提供可复用的默认半径设置，`GameplayEffectContext` 则随本次伤害应用传递具体数据。在构造参数时，项目会写入四个字段：是否为范围伤害的开关、内半径、外半径，以及本次调用传入的落点原点。如果先在草图上标出两个落点并判断哪三个字段可以相同，再去看位标志与序列化逻辑，就能更清楚地看出某个字段丢失时会影响哪一次命中。 [参数构造](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87)本节英文字幕共 270 条，最后一条的时间码为 19:29.270。



## 为什么掩码宽度是 20？

课程后半部分转向按需序列化的协议设计：先判断本次伤害是否属于范围伤害，再决定哪些可选字段需要随网络传输。按课程讲解，新增标志位占据索引 16、17、18 和 19。 [掩码写入](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91)

如果只听口述的位数，很容易在边界上出现差一错误；而学习仓库的实际写法是 `Ar.SerializeBits(&RepBits, 20)`。从 0 开始编号时，要覆盖到索引 19，掩码宽度就必须写满 20 位；同时，这组位掩码只承载标志位本身，浮点半径与三维向量会在后续按对应标志位另行序列化。 [按位读取](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L175-L190)

<span id="如何让这个错误一定暴露" aria-hidden="true"></span>

## 如何让序列化与衰减问题各自暴露？

对于排查这类问题，本站建议先做一轮收发端往返测试：将范围伤害开关设为真，内半径与外半径分别设为 100 和 300，落点原点设为 (50, 20, 0)，再核对接收端这四项是否一致。随后把原点改为世界零点再测一次；如果只测世界零点，缺失的最高位可能因为默认值恰好看起来正确而被掩盖。

接着可以单独验证距离衰减：把目标放在距离原点 200 的位置，在基础伤害为 80、最低伤害为 0、线性衰减指数为 1 且排除遮挡与其他抗性的假设下，内外半径中点处的预期基础伤害分量为 40。往返测试用来检验序列化，距离测试用来检验衰减计算，两者的失败条件互不替代；文末附带的讲师课程提交与学习仓库最终版本链接对应不同来源，上述两组参数均为本站设计的验证用例。
