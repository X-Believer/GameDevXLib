---
title: "解构牌型价值：《小丑牌》的计分演算与构筑设计解析"
subtitle: "熟悉的扑克牌型负责让人快速上手，商店里的小丑牌却会改变每张牌值多少钱。几轮之后，同样一对牌可能变成构筑的中心。"
kind: "游戏鉴赏"
group: "TGA 提名档案"
categories: ["game-appreciation", "design"]
status: "机制与评论"
sourceAuthors: ["LocalThunk"]
year: "2024"
award:
  name: "年度游戏"
  winner: false
keywords: "TGA 2024 小丑牌 分数结算创造改造空间 Balatro"
sources:
  - label: "提名记录 · Gematsu · The Game Awards 2024 nominees"
    url: "https://www.gematsu.com/2024/11/the-game-awards-2024-nominees-announced"
  - label: "报道 · Game Developer · LocalThunk on poker as onboarding"
    url: "https://www.gamedeveloper.com/business/localthunk-knew-balatro-needed-to-draw-players-in-with-poker"
  - label: "评论 · PC Gamer · Balatro review"
    url: "https://www.pcgamer.com/balatro-review/"
---

[提名记录](https://www.gematsu.com/2024/11/the-game-awards-2024-nominees-announced)

<span id="第一次接触这款游戏" aria-hidden="true"></span>

## 玩法背景

由开发者 LocalThunk 打造的《小丑牌》（Balatro）曾入围 2024 年 TGA 年度游戏提名（未获该奖项）。从系统骨架来看，它剥离了传统扑克牌桌上与对手比拼牌面大小的博弈，将核心循环重构为一场对抗不断攀升的分数门槛的数值挑战。玩家手持一副标准扑克牌，在有限的出牌与弃牌次数限制下，通过打出特定牌型来累积过关所需的分值。每轮达标后获得的资金，则用于商店阶段购买能够改写局部规则的小丑牌、各类扩充卡包以及卡牌强化组件。

<span id="分数结算创造改造空间" aria-hidden="true"></span>

## 计分与构筑

《小丑牌》的计分底层逻辑建立在“筹码（Chips）乘以倍率（Mult）”的简单算式之上。每次出牌时，系统首先依据所打出的基础牌型赋予初始的筹码与倍率，随后叠加计分卡牌及各类小丑牌的修饰效果，最终将两者相乘得出单手总分。基础牌型虽然只是整套数值计算的起点，但即便到了游戏后期也依然发挥着基础作用，只是不再独自决定最终得分的上限。

由于部分加法与乘法效果的触发顺序会直接改变乘积结果，玩家无需死记硬背复杂的全阶段触发规则，更不能简单地将整个结算流程概括为“所有效果一律从左到右”；在实战中，通过观察出牌时的实际结算动画，并手动调整小丑牌的排列位置，便能直观地摸清最佳的顺序配置。

在具体的对局决策中，牌型的选择往往取决于当下的牌组状态而非单纯的牌型大小。假设在前期商店遇到一张鼓励打出“对子”并能提供倍率加成的小丑牌，而当前初始牌组本身就比较容易稳定凑出对子，玩家便可以先估算一番：加上这张小丑牌的增益后，打出的对子是否足以跨过下一轮的分数门槛。如果此时牌组尚未经过改造，无法稳定凑出同花，一味强行追逐高分大牌反而可能白白耗尽宝贵的弃牌次数。这并非意味着同花在整体强度上不如对子，而是在资源受限的前期，顺应现有牌组去选择更容易落地的得分路径往往更为稳妥。

一旦确立了围绕对子展开的构筑方向，牌局内的操作便会分化为提升“成型稳定性”与放大“单次得分收益”这两类核心目标。在牌库管理上，删除无关杂牌能够直接减少牌库总量，而复制关键点数虽然增加了总张数，却有望提高目标牌在牌库中的占比；这两种手段都能有效服务于特定构筑，但前者属于精简规模，后者则未必能无条件提高凑出对子的概率，因此不可将两者混为一谈。

与此同时，购入新的计分组件或微调小丑牌站位，则是在为已经成型的牌型拔高得分上限。值得注意的是，首领盲注往往带有针对特定出牌方式或牌型的限制效果，任何纸面上的高分构想，最终都必须经受住剩余出牌与弃牌次数的实战检验，确保能够稳定打出才算真正有效。

<figure class="appreciation-diagram">
  <img src="../../labs/game-appreciation/tga-2024-balatro-zh.webp" width="960" height="336" loading="lazy" decoding="async" alt="建立基础牌型 → 小丑改写计分 → 回店调整牌组">
  <figcaption>GameDevXLib 原创机制图</figcaption>
</figure>

<p><a class="game-gallery" href="https://www.playbalatro.com/press-kit">查看高清实机截图 · Playstack · Balatro Press Kit ↗</a></p>

<span id="让入门语言简短让组合活下去" aria-hidden="true"></span>

## 反馈与取舍

为了让这套动态改写的算式保持清晰可读，游戏在计分结算时采用了分步视觉反馈机制，逐一跳出筹码累加、倍率翻倍以及各张小丑牌的独立触发动画。玩家能够直观追踪到究竟是哪几张组件在关键时刻抬高了总分，进而在回到商店面对有限的资金与小丑牌槽位上限时，有依据地决定保留哪张核心卡、淘汰哪张过渡卡。

从系统设计的角度来看，借用大众熟知的扑克牌型与术语，极大地降低了玩家首次上手的认知负担，而游戏真正的策略深度则源于玩家亲手改造底层计分规则的过程。如果游戏界面缺乏清晰溯源数值变化的能力，玩家在面对指数级增长的分数门槛时，学习路径就极易退化为盲目背诵固定的构筑公式。相反，当每一次失败都能在结算动画中被清晰归因时，失利本身就会转化为下一局可以立刻验证的新思路。

<span id="报道和评论怎么看" aria-hidden="true"></span>

## 报道评论

在外界关于本作设计脉络的记录中，不同信源提供了各自的观察切面。行业媒体 Game Developer 在转述开发者 LocalThunk 的对谈时指出，经典扑克玩法《锄大地》（Big Two）是本作的重要灵感来源之一，而借用标准扑克词汇则是降低玩家理解门槛的切入点。 [报道 · Game Developer · LocalThunk on poker as onboarding](https://www.gamedeveloper.com/business/localthunk-knew-balatro-needed-to-draw-players-in-with-poker)游戏媒体 PC Gamer 的评测则从玩家经历的首轮弃牌与首次进店讲起，具体拆解了玩家是如何一步步抛弃传统扑克牌型大小观念，转而适应这套数值构筑逻辑的。 [评论 · PC Gamer · Balatro review](https://www.pcgamer.com/balatro-review/)至于前文关于分步计分反馈、构筑稳定性与失败归因学习的探讨，则是基于机制拆解的分析视角。
