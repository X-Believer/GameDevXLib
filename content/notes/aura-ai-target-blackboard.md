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

角色正在追最近的玩家，目标从场景中消失。下一次服务更新时，行为树需要回答两项问题：还有目标吗？若有，它距离多远？只有数值却没有对象，很容易让下游分支把过期的测量当成当前事实。

这里的角色是 Aura 由 AI 控制的单位。一项行为树服务按配置更新感知结果，黑板则保存后续行为节点共享的目标和距离。服务先看自己的阵营标签，决定本轮应该找玩家还是敌人。可以让一个敌人面前只剩最后一名玩家，等待一次扫描后移除他，再等下一次扫描。分别记录两轮写入的对象和数值。第二轮的最大浮点数标记这次没有测量结果，读取距离来判断追击范围之前，先确认黑板里还有有效目标。

## 从一次扫描得到配套的两个结果

个人实现先按拥有者的 Actor Tag 决定要查找 Player 还是 Enemy，获取候选对象。每次采样从“空对象、最大浮点数”开始，遇到距离更小的有效候选时一起替换最近对象和距离。循环结束后把两个结果都写进黑板。若本次一个候选都没有，写回的就是空对象和初始距离，而不会留着上一轮的对象。[个人实现 · 选择最近对象并同时更新两个键](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AI/BTService_FindNearestPlayer.cpp#L9-L37)

## 哪些用例比单人追逐更有说服力？

放两个目标，在它们位置交换后检查两个黑板键是否仍对应同一个对象。再移除所有目标，检查行为分支能否识别“没有可行动的对象”。可额外放两个等距目标；这个实现只在严格更近时替换，所以平局取决于候选遍历顺序。若玩法要求维持当前目标直到另一个明显更近，就需要单独设计切换阈值或稳定的决胜规则。

课程第 3 节 05:25 附近定位服务，第 4 节 05:38 附近讨论黑板键，第 5 节 07:52 附近将目标与距离放在一起（字幕至 15:34、16:12、15:58）。上述边界按个人 C++ 实现追踪，未声称项目已包含目标滞回策略。
