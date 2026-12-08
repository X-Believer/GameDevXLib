---
title: "《地下蚁国》为什么把愿意试错的玩家单独请进测试版？"
subtitle: "Slug Disco 的社区经理记录了一个小团队的发布选择：买了抢先体验的人，对未完成版本的耐心并不相同。"
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry","design"]
sourceAuthors: ["Mike Connor"]
keywords: "地下蚁国 Empires of the Undergrowth Slug Disco 抢先体验 测试分支 社区测试 RTS"
status: "开发成员复盘专题研读"
sources: [{"label":"Mike Connor · Quality over quantity 与 Optional betas 两节","url":"https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access"}]
---

在《地下蚁国》（Empires of the Undergrowth）中，玩家的日常循环是扩建巢穴、调配工蚁外出觅食，随后率领蚁群投入战斗。一旦某个兵种的资源消耗发生变动，连锁反应会直接改变增援的速度，甚至决定蚁后能否在进攻中存活下来。面对这种核心数值的调整，愿意重开一局来验证新机制的测试者，与只想顺利推完现有战役的抢先体验玩家，对版本更新节奏有着截然不同的诉求。[开发商发布的 Steam 游戏介绍](https://store.steampowered.com/app/463530/Empires_of_the_Undergrowth/)

<span id="每一次出包都占用了谁的时间" aria-hidden="true"></span>

## 频繁发版背后的时间账与反馈混杂

对于规模有限的独立团队而言，每一次面向全体玩家推送正式补丁都有着实打实的成本。社区经理 Mike Connor 在回顾开发历程时提到，制作一个可公开发布的完整构建包，至少需要一名开发者投入整整一天的时间；如果打包过程中遇到意外问题，耗时还会进一步拉长。

在抢先体验阶段，玩家群体的诉求天然存在分化：有的玩家热衷于第一时间摸索实验性内容，另一些付费用户则更希望获得一段连贯、稳定的完整战役体验。如果开发者每次微调完数值就向所有玩家推送更新，不仅开发团队的工时会被反复的打包流程切碎，两类玩家截然不同的反馈也会混杂在一起，让团队难以判断问题的真实归属。[Connor 对出包成本和玩家预期的回顾](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

<span id="同一项更新可以先回答两个不同的问题" aria-hidden="true"></span>

## 拆分测试层级：先排查规则漏洞，再验证新手认知

为了理顺验证流程，开发团队引入了自愿加入的测试版分支，专门用于收集实验性功能与平衡性改动的反馈。在 2022 年火蚁更新上线前，团队还进一步从社区中筛选出能提供细致反馈的成员，将他们编入专门的测试小组。

这种分层机制让同一项改动可以分步回答两个不同维度的问题：开发者先借助核心测试小组排查新规则是否存在严重漏洞，随后再通过更广泛的玩家群体观察新内容是否易于理解。因为经验丰富的老玩家早已熟稔底层机制，他们非常擅长揪出“哪套兵种组合过于强势”，但也正因如此，他们很容易忽略普通玩家初次接触新规则时遇到的理解障碍。[作者介绍自愿测试与固定小组](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

<span id="给一次塔防更新写两道不同的验收题" aria-hidden="true"></span>

## 为塔防数值调整设计两套独立的验收标准

如果我们把这种思路套用到具体的塔防数值调整中——假设你刚刚修改了一种工蚁的资源消耗——在验收时便可以针对两类人群设置不同的测试条件与问题：

- **面向测试小组**：提供完全相同的测试地图与初始资源，观察并询问他们在第几波攻势中开始出现滚雪球效应，以及具体是哪一步操作触发了这一局面。这一步负责剥离出纯粹的数值与机制组合问题。
- **面向首次体验者**：不提供任何额外提示，仅保留游戏内的正常说明，询问他们在资源彻底耗尽之前，能否凭借现有信息预判到崩盘的原因。这一步负责检验界面的信息传达是否清晰。

在版本发布前夕，开发团队如果能将这两份答卷分开复盘，就能清晰分辨出眼前的困难究竟源于“数值失衡”还是“引导缺失”。这远比把所有玩家的“太难了”笼统平均成一个满意度分数，更能为下一步的修改指明方向。
