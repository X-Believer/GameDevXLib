---
title: "追踪目标离开后，AI 黑板里的距离应该是什么？"
subtitle: "检查 Aura 的最近目标服务，理解目标对象与距离为何要在同一次采样中更新。"
kind: "课程对读"
group: "Aura · Enemy AI"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura AI Blackboard 行为树 Service 最近目标 距离 空集合"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 选择最近对象并同时更新两个键","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37"},{"label":"随课提交 · 第 3 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/872a4f3a522f777f461a43a9278f2122d6b31eb6"},{"label":"随课提交 · 第 4 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/e3977debe6e2534de5d5dce0e418d03ed266da7b"},{"label":"随课提交 · 第 5 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/8074bea04bfc0151fab17b9c584671ae41c430d4"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/742e879fb23e9e18f7c463e2b022982c20c58814"}]
---

设想这样一个场景：在 Aura 项目中，一名敌人正在追逐场上的最后一位玩家。当这位玩家离开场景后，行为树服务会再次扫描周围环境，并将最新的目标对象与距离一并写入黑板，供后续节点读取。要验证这套逻辑是否可靠，可以先确认该敌人的阵营标签确实指向玩家，再对比玩家离开前后两次扫描的黑板数据。如果本轮扫描没有发现任何目标，黑板中写入的最大浮点数就代表当前没有可测量的距离。因此，行为树后续若要拿黑板里的距离来判断是否继续追击，前提是先确认目标对象依然存在。

<span id="从一次扫描得到配套的两个结果" aria-hidden="true"></span>

## 单次扫描如何同步输出目标与距离

在个人 C++ 实现中，服务首先根据拥有者的 Actor Tag 决定要检索 Player 还是 Enemy，以此获取场景中的候选对象。每次采样都会将初始状态重置为空对象与最大浮点数；在遍历候选对象时，只有遇到距离严格更小的有效目标，才会同步替换最近对象和最近距离。循环结束后，无论是否找到目标，代码都会将这两个结果一并写回黑板。这意味着，一旦本轮扫描没有任何候选对象，黑板里更新的就是空对象与初始的最大浮点数，而不会残留上一轮的旧目标数据。[个人实现 · 选择最近对象并同时更新两个键](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37)

<span id="哪些用例比单人追逐更有说服力" aria-hidden="true"></span>

## 用多目标测试边界与切换规则

相比单一目标的追逐，引入多个目标能更充分地检验黑板同步与切换边界。可以先在场景中放置两个目标并交换它们的位置，检查黑板中记录的距离与目标对象是否依然指向同一个实体；随后移除所有目标，验证行为树的分支能否正确识别出当前没有可行动的对象。此外，还可以放置两个距离完全相等的目标进行测试：由于当前实现仅在距离严格更小时才执行替换，遇到等距平局时的结果完全取决于候选对象的遍历顺序。如果具体玩法需要 AI 保持锁定当前目标，直到另一个目标明显更近时才切换，就需要在此基础上单独设计切换阈值或稳定的决胜规则，目前这属于针对原型的扩展建议。

在相关课程记录中，第 3 节 05:25 附近定位了该行为树服务，第 4 节 05:38 附近讨论了对应的黑板键，第 5 节 07:52 附近则将目标与距离组合在一起（三节字幕分别结束于 15:34、16:12 与 15:58）。以上分析均基于个人 C++ 实现的追踪边界，并未声称原项目本身已内置目标滞回策略。
