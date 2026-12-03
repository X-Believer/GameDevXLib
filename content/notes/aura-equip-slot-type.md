---
title: "先选了被动技能，又点了主动槽，菜单应不应该提交？"
subtitle: "跟踪装备选择的一次短会话，弄清能力身份、槽位身份和槽位许可类型怎样配合。"
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 装备槽 被动 主动 AbilityType SlotTag SpellRowGlobePressed 菜单交互"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 开始等待并检查槽位类型","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148"},{"label":"个人实现 · 另选技能时终止旧等待","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73"},{"label":"随课提交 · 第 29 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/e94c3dd6c0dadc5116473f03d7eaeb16bd58bfa5"},{"label":"随课提交 · 第 30 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/d7e129e4818fffd8b42f7bf354efc73df1a3a34c"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

给被动光环选槽时误点了鼠标主键槽，预期应该是什么？如果点击立即覆盖主动法术，玩家的一次普通误点就改变了整套配置。Aura 菜单把这项操作拆成开始选择和确认兼容目标两步。

## 一次点击里包含三个身份

选中技能的标记用来查它的 AbilityType；快捷槽自身有 SlotTag；该行允许装备的类型作为单独参数传入。SpellRowGlobePressed 先检查当前是否在等待选槽，再精确比较选中技能类型与槽位支持的类型，两者匹配才发送装备请求。只比较技能名和槽名会混淆“放在哪里”与“允许放什么”。[个人实现 · 开始等待并检查槽位类型](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148)

## 所选技能改变以后，上一轮请求怎么办？

玩家可能点了“装备”，却在选择槽位前切到另一项技能。个人实现进入新选中流程时会发出停止等待的通知，并清除等待标记。建议依次尝试三种输入：直接点空槽；选择被动技能后点主动槽；开始选槽后换技能，再点原来的槽。最后补一个合法的同类型操作作对照，记录是否产生装备请求和界面高亮是否清除。[个人实现 · 另选技能时终止旧等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73)

阅读定位为第 29 节 15:23 附近的技能类型比较与第 30 节 14:50 附近的槽位占用情形（字幕至 22:46、42:03）。这里追踪的是普通玩家界面中的请求流程，后续对装备结果的显示另见快捷栏刷新文章。
