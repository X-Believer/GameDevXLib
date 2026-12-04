---
title: "《杀戮尖塔》怎样判断一张卡该不该削弱？"
subtitle: "从 Madness 的胜局相关性、进阶难度与问答里的治疗反例，设计一次能解释技能选择的实验。"
kind: "GDC 精读"
group: "GDC 2019"
categories: ["gdc","design"]
year: "2019"
keywords: ["Slay the Spire","杀戮尖塔","平衡","Madness","数值设计","选择偏差","Roguelike"]
speakers: ["Anthony Giovannetti"]
status: "全场转录精读"
related: ["gdc-2019","gdc-2012"]
sources: [{"label":"GDC 官方录像","url":"https://www.youtube.com/watch?v=7rqfbvnO_H0"},{"label":"GDC 讲义","url":"https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf"},{"label":"社区机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=7rqfbvnO_H0"}]
---

《杀戮尖塔》每场战斗结束后可能给玩家新的卡牌。选进牌组后，它会和现有卡牌一道进入下一场的抽牌循环，因此奖励出现的时机和原来的牌组都影响使用结果。这场演讲从一个实际数据问题切入，解释开发者怎样在看见胜率之后检查它为何升高。

**GDC 2019 · Anthony Giovannetti · Mega Crit Games**  
**阅读依据**　通读整场公开英语机器转录，覆盖开场、主讲和约 22:33 至 35:19 的现场问答，同时核对大会的 22 页讲义。机器转录有专名误听和结尾重复，以下时间为回看起点。原始录像、讲义与转录可以对照阅读。[GDC 录像](https://www.youtube.com/watch?v=7rqfbvnO_H0) · [大会讲义](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf) · [带时间轴的社区转录](https://dklassic.github.io/GDC-transcript/?v=7rqfbvnO_H0)

如果平衡表告诉你，一张叫 Madness 的卡格外常见于通关卡组，你会怎样改它？Giovannetti 给出的第一条线索是去查这张卡**通常在什么时候获得**。玩家往往要活到第三幕后段，才会遇到给它的事件。一个前两幕就倒下的玩家，连进入这组样本的机会都少。贸然削弱它，相当于拿卡牌数值去修正样本的组成。[录像 10:48–11:44](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=648s) · [讲义第 13 页](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=13)

## “值得选”具体意味着什么

有些卡给整副牌提供构筑方向，有些卡则能填补许多卡组的小缺口。两者都可以有价值，即使选择率、胜率大不相同。团队担心的是一种组合同时满足两项条件：威力压倒其他路线，而且玩家很容易重复凑齐。此时奖励界面看似给出三张卡，熟练玩家却可能只剩一个理由做选择。反过来，Corruption 和 Dead Branch 能产生惊人的连锁收益，但玩家无法在开局指定它们，甚至可能先放弃前者、之后才发现后者。这次错过和下次凑齐，都让选择留有悬念。[录像 03:00–06:07](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=180s) · [讲义第 7–8 页](https://media.gdcvault.com/gdc2019/presentations/Giovannetti_Anthony_SlayTheSpire.pdf#page=7)

问答里有一个更尖锐的反例：如果不断重复治疗能让玩家以最好状态结束战斗，最优操作就变成拖延结束。它和一次罕见的爆发连锁都很强，实际占用玩家时间的方式却完全不同。前者奖励重复劳动，后者给一次构筑选择提供高潮。因此要问两件事：达成强度的机会有多大？找到它之后，玩家最划算的下一步到底好不好玩？[问答 22:55–24:29](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1375s)

## 看见异常之后，怎样追原因

**先选对分母。** 另一处偏差来自两名特别投入的早期测试者。他们打的局数远超其他人。按每局等权取平均，会让这两个人的玩法占据很大比重。与 Madness 对照着看，前者是少数人贡献了过多观测，后者是活到后期才可能获卡。编辑建议是分别做按玩家汇总、按到达章节分组的检查；这些是复盘方法，演讲没有给出随机分配得出的卡牌因果效应。[录像 11:18–12:25](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=678s)

**再找统计看不见的那次犹豫。** 死亡和通关后上报的对局记录能包含沉默玩家。直播里，玩家恰好会把犹豫说出口：看见某件遗物时为什么叹气，明明赢了为什么还觉得烦。前一种材料覆盖面广，后一种材料让设计师有机会发现一个可验证的解释。进阶等级也提供了分组手段，但它是逐层解锁且自选的，读表时仍要考虑不同层玩家的组成。[录像 09:05–10:46](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=545s) · [进阶与直播 15:49–18:53](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=949s)

**改完以后仍要观察。** 早期内部测试近乎每日出包；进入抢先体验后，愿意尝鲜的玩家留在测试分支，主分支以周为单位接收改动。每日挑战从另一种难度竞争转向奇特规则组合，就是一次更换玩法目标的调整。别漏听最后的问答：团队也经历过深夜热修，讲者说下次会考虑双周节奏。值得移植的是让反馈赶上下一次决策，节奏要与团队实际维护能力相称。[录像 14:17–15:41](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=857s) · [每日挑战 19:18–20:18](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=1158s) · [发布成本 33:41–35:12](https://www.youtube.com/watch?v=7rqfbvnO_H0&t=2021s)

## UE 实验：晚出现的技能真的过强吗？

给自己的 UE Roguelike 做一个最小实验。假设“击杀回盾”只在第三关奖励池出现，以一次奖励机会为一行，记录测试版本、匿名对局编号、难度、所在关卡、当前生命、候选技能、被选技能，以及此后的通关结果。**把展示过但未选择的机会也记下来**，否则只能看到使用者。

先画全体玩家的持有与未持有胜率，再只看同版本、同难度、同样走到第三关且见过该技能的玩家。若差距缩小，应优先调查获得机会带来的偏差。若仍有差距，回看若干对局，检查高生命或特定构筑的玩家是否更愿意选它。两组仍由玩家自己选择，差距只能决定下一轮测试的问题。最后看一个录像中才清楚的指标：玩家是否故意留下弱敌拖延结束，以便反复回盾？这比单独盯着总胜率，更接近“改动之后会鼓励玩家怎样玩”。
