---
title: "同等级的战士与法师，为什么能共用一套属性初始化流程？"
subtitle: "区分职业专属的主属性效果与共享的派生、生命资源效果，再跟踪它们的应用次序。"
kind: "课程对读"
group: "Aura · RPG Character Classes"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS 职业 CharacterClassInfo 初始化 主属性 派生属性 等级"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 构造并依次应用三个效果","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93"},{"label":"个人实现 · 职业资料结构","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53"},{"label":"随课提交 · 第 2 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/16c72c3fe0a00d3ce1712583252102bd09bde94d"},{"label":"随课提交 · 第 3 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/773288d87a84a49e17100fbd25dc0d4eb82c7703"},{"label":"随课提交 · 第 5 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/29f571c3e5a11e6d131511ed4a1998ba0d5a10c0"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/bb54da9c3c6966204b700e85357671700ea450c7"}]
---

关卡里放了两个同等级的敌人，职业不同，却都显示相同的初始力量。不要急着给两个蓝图各写一套初始化：先看它们取到的是同一份职业数据，还是两份不同数据恰好得出相同的结果。

## 哪一层决定差异？

个人实现先从职业资料中取当前职业的默认信息，再用其中的 PrimaryAttributes 创建主属性效果规格。随后使用职业资料资产上公共的 SecondaryAttributes 和 VitalAttributes。三个规格都携带传入的等级并分别应用到同一个能力系统组件。这样职业差异集中在配置入口，而各职业可以用同样的流程计算后续属性。[个人实现 · 构造并依次应用三个效果](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93) · [个人实现 · 职业资料结构](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53)

## 用两步检查定位输入错误

先固定等级，只换职业，分别记录查到的主属性效果类以及应用后的主属性。再固定职业，只改等级，观察同一效果在两个等级下求得的数值。如果第一组从一开始就选中了同一个效果类，查职业映射；如果效果类和主属性都对，最终生命值却异常，再看派生与生命资源效果使用的输入。对于依赖主属性的后续计算，应用顺序也是这份配置的一部分。

课程第 2 节 05:44 附近讲职业资料结构，第 3 节 01:17 附近引入不同职业的默认效果，第 5 节 12:52 附近进入初始化实现（英文字幕分别至 07:27、04:28、22:40）。以上比较是建议的双变量实验。
