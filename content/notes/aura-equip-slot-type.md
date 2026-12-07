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

给被动光环选槽时误点了鼠标主键槽，预期应该是什么？如果这一下点击立即覆盖了主动法术，玩家的一次普通误点就会直接改变整套技能配置。Aura 的技能菜单把这项操作拆成了“开始选择”和“确认兼容目标”两步，在提交请求前先拦住不匹配的槽位点击。

<span id="一次点击里包含三个身份" aria-hidden="true"></span>

## 槽位点击背后的三层身份区分

在 `SpellRowGlobePressed` 回调里，一次槽位点击实际上同时牵涉三个独立的身份信息：选中技能的标记用来查询它的 `AbilityType`，快捷槽自身带有 `SlotTag`，而该行允许装备的类型则作为单独的参数传入。`SpellRowGlobePressed` 收到点击后，会先检查菜单当前是否处于等待选槽的状态，接着将选中技能的 `AbilityType` 与槽位支持的类型做精确匹配，只有两者一致才真正发送装备请求。如果只拿技能名和槽名作比较，就会把“放在哪里”（`SlotTag`）与“允许放什么”（类型校验）混为一谈。[个人实现 · 开始等待并检查槽位类型](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148)

<span id="所选技能改变以后上一轮请求怎么办" aria-hidden="true"></span>

## 中途切换技能与本地请求验证

当玩家已经点了“装备”、却还没来得及点目标槽位就切到另一项技能时，菜单状态必须及时重置。按照个人实现的做法，进入新的技能选中流程时，系统会发出停止等待的通知，并清除当前的等待标记，避免上一轮的选槽状态串到新技能上。 [个人实现 · 另选技能时终止旧等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73)

为了验证普通玩家界面里的这套前置请求流程是否可靠，建议按顺序实测以下几组输入，并逐一记录是否产生了装备请求以及界面高亮是否清除：

1. 未点“装备”时直接点击空槽。
2. 选中被动技能后，点击主动槽。
3. 开始选槽后切换到另一项技能，再回头点击原来的槽位。
4. 补一组合法的同类型技能与槽位操作作为对照。

这里追踪的是界面前端的请求发起阶段（后端权威装备逻辑另有独立校验）。如需对照具体的实现节点，可参考 Spell Menu 课程第 29 节 15:23 附近的技能类型比较，以及第 30 节 14:50 附近的槽位占用情形（两节字幕分别至 22:46 和 42:03）；至于装备成功后的快捷栏刷新表现，则由快捷栏更新的配套文章继续跟进。
