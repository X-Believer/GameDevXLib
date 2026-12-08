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

当关卡里出现两个同等级却不同职业的敌人，而他们在初始状态下都显示出相同的力量数值时，很容易让人怀疑是不是属性初始化管线出了问题，甚至想直接为每个职业各自拆出一套蓝图逻辑。但在动手分叉之前，更值得先核对一个前提：它们在查询阶段到底拿到了同一份职业数据，还是两份不同的配置恰好算出了相同的数字。把差异收口到数据入口，往往比复制粘贴多套初始化流程更能保持后续规则的一致。

<span id="哪一层决定差异" aria-hidden="true"></span>
## 将职业差异收口在主属性入口，用同一套流程推进后续计算

一种可行的个人实现思路，是先从职业资料中读取当前职业对应的默认记录，并从这条记录里取出 `PrimaryAttributes` 来生成主属性效果规格。紧接着，再从职业资料资产上读取公共的 `SecondaryAttributes` 和 `VitalAttributes`，同样为它们创建效果规格。这三个规格都会带上传入的等级，并按先后顺序分别应用到同一个能力系统组件上。通过这种方式，不同职业的差异集中在最前面的配置取值入口，而依赖主属性的派生属性和生命资源则可以沿着同一条初始化管线往下推进。[个人实现 · 构造并依次应用三个效果](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93) · [个人实现 · 职业资料结构](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53)

<span id="用两步检查定位输入错误" aria-hidden="true"></span>
## 用两步单变量对照排查配置与计算顺序

当观察到初始属性或生命值不符合预期时，可以通过两步对照把问题拆开，而不是盲目猜测是数据表填错还是公式写错。第一步固定等级、只切换职业，分别记录查到的主属性效果类以及应用后的主属性结果；第二步固定职业、只调整等级，观察同一效果在不同等级下求出的数值变化。如果第一步在刚起步时就发现两个职业选中了同一个效果类，重点应检查职业映射；如果效果类和主属性都没问题，唯独最终生命值出现异常，则应进一步查看派生属性与生命资源效果所读取的输入，同时确认按顺序应用是否存在依赖未就绪的情况。课程第 2 节 05:44 附近讲职业资料结构，第 3 节 01:17 附近引入不同职业的默认效果，第 5 节 12:52 附近进入初始化实现（英文字幕分别至 07:27、04:28、22:40），上述两组对照均为建议的双变量实验。
