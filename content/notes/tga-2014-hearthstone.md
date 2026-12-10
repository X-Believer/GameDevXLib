---
title: "《炉石传说》｜用固定资源分配变化的手牌"
subtitle: "以 2014 年的《炉石传说：魔兽英雄传》为观察对象，最清楚的设计骨架是法力曲线与英雄技能。每回合资源上限逐步增长，新手看一眼手牌的费用就能预想下一轮的选择，熟练玩家则能据此猜测对方可能做什么。"
kind: "游戏鉴赏"
group: "TGA 提名档案"
categories: ["game-appreciation", "design"]
status: "机制与评论"
sourceAuthors: ["Blizzard Entertainment"]
year: "2014"
award:
  name: "年度游戏"
  winner: false
keywords: "TGA 2014 炉石传说 用固定资源分配变化的手牌 Hearthstone"
sources:
  - label: "提名记录 · GameSpot · 2014 Game Awards Nominees Announced"
    url: "https://www.gamespot.com/articles/2014-game-awards-nominees-announced/1100-6423734/"
  - label: "报道 · Blizzard · Fireside Chat Developer Panel Recap"
    url: "https://hearthstone.blizzard.com/en-us/news/16421344/fireside-chat-developer-panel-recap-11-7-2014"
  - label: "评论 · The Guardian · Hearthstone review: a compelling, if simple, card game"
    url: "https://www.theguardian.com/technology/2014/may/05/hearthstone-review-card-game"
---

[提名记录](https://www.gamespot.com/articles/2014-game-awards-nominees-announced/1100-6423734/)

当回合来到三点法力，玩家面对的是一个典型的资源取舍场景：是花光全部费用铺下一名中型随从，还是打出一张一费法术并补上英雄技能。如果场上的威胁只需要少量伤害就能清理，后一种打法就能把更强力的随从留到后续回合。在《炉石传说》2014 年奠定的基础框架里，下回合的法力上限按固定节奏增长，但即将抽到的手牌却是未知数，每一回合的操作都在即时收益与未来牌效之间寻找平衡。

<span id="一局先从怎样取胜说起" aria-hidden="true"></span>

## 对局胜负与基础规则框架

这套围绕《魔兽》角色构建的双人卡牌系统，让每位玩家携带各自构筑的套牌入场，在自己回合内执行抽牌、消耗法力召唤随从或施放法术等行动。常规对局的终点是将敌方英雄的生命值削减至零，而在达成这一目标前，牌手必须根据手牌与套牌特性做判断——例如何时可以忽略随从直接抢血，或者是否需要交出解牌来保住己方场面的优势。

本文聚焦于游戏在 2014 年呈现的核心机制结构。至于后期扩展包中引入的随机牌张，下文仅用来辅助剖析设计团队的思路，具体的赛季环境强弱或流派卡表则不在讨论之列。

<span id="用固定资源分配变化的手牌" aria-hidden="true"></span>

## 在单回合内拆解三点法力的去向

假定当前处于三费回合，手牌中同时握有一张中费随从与一张低费伤害法术。面对敌方场上的小型随从，如果预判它在下回合大概率会与己方随从主动交换，那么本回合直接拍出更扎实的随从站场就是合理选择。反之，若对手的随从只要存活就能持续制造资源，优先用伤害法术将其清除便显得更为关键；倘若施法后仍有富余费用，还可以顺带开启英雄技能。

<figure class="appreciation-diagram">
  <img src="../../labs/game-appreciation/tga-2014-hearthstone-zh.webp" width="960" height="336" loading="lazy" decoding="async" alt="获得法力 → 分配费用 → 保留下轮选择">
  <figcaption>GameDevXLib 原创机制图</figcaption>
</figure>

这种独立于抽牌之外、随时可见的固定操作，不仅填补了费用空隙，还成了新手理解“法力曲线”的绝佳抓手——它让人直观地感受到，随着每回合预算稳步上涨，手里不同费用的卡牌该如何顺次衔接。

<p><a class="game-gallery" href="https://blizzard.gamespress.com/en-AU/Hearthstone/Focus/Hearthstone">查看高清实机截图 · Blizzard Press Center · Hearthstone assets ↗</a></p>

<span id="让变化发生在可理解的预算里" aria-hidden="true"></span>

## 固定预算如何框住随机性与对手预判

可预测的法力增长机制，将未知的牌库抽选与随机效果限制在一个可讨论的边界内，让牌手在赛后复盘时能够清晰推演当时究竟有哪些现实选项。当站位调整、抽牌顺序或构筑取舍能够部分消化随机波动时，不确定性便会转化为考验临场应变的契机；相反，如果某个随机结果的影响过于剧烈且缺乏提前规避的空间，就容易直接抹平前几个回合积累的运营优势。

这条固定的费用曲线同样是推测对手意图的标尺。当对手在早期回合选择空过，意味着下一轮其法力上涨后将解锁更多出牌组合，此时你可以决定继续扩大场面，或是为可能到来的范围伤害留出后手余地。随机要素固然能让相似的开局衍生出不同走向，但过度的剧烈波动也会削弱玩家对下回合局势的推断依据。

从设计视角切入，一个值得考察的问题是：在随机事件发生前与发生后，玩家分别还握有几次决策机会。只有当牌手既能提前预留容错空间，又能在结果揭晓后依然保有应对手段时，意外才会让对局显得更加耐人寻味。

<span id="报道和评论怎么看" aria-hidden="true"></span>

## 扩展包设计思路与首发体验的外部观察

外界与官方文献对这套系统的评价呈现出不同的观察切面。Blizzard 在炉边聊天纪要中以《地精大战侏儒》为例，阐述了随机性如何为对局注入变化，同时探讨了开发团队对玩家“失控感”的考量。 [报道 · Blizzard · Fireside Chat Developer Panel Recap](https://hearthstone.blizzard.com/en-us/news/16421344/fireside-chat-developer-panel-recap-11-7-2014)而在更早期的外部报道中，《卫报》的首发期评论一方面认可了卡牌操作的简洁与易读性，另一方面也指出其玩法在初上手时可能显得较为简单。 [评论 · The Guardian · Hearthstone review: a compelling, if simple, card game](https://www.theguardian.com/technology/2014/may/05/hearthstone-review-card-game)前者记录的是扩展包阶段的设计立场，后者则反映了基础版本刚推出时的直观游玩感受。
