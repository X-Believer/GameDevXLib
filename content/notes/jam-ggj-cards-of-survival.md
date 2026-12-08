---
title: "《Cards of Survival》里，库存更多为什么还会掉血？"
subtitle: "从村庄的一次日末结算，理解资源总量、短缺和随机事件之间的关系。"
kind: "Jam 作品分析"
group: "GGJ Next 2026 · 菲律宾"
year: "2026"
categories: ["jams","design"]
sourceAuthors: ["Yelzy","Rhe_Rivius","Jinneu"]
keywords: "Cards of Survival 菲律宾 GGJ Next Godot 卡牌 资源下限 风险 回合结算"
status: "作者材料与获奖记录对读"
sources: [{"label":"作者作品页与完整操作规则","url":"https://yelzy.itch.io/cards-of-survival"},{"label":"作者提交与创作缘起","url":"https://itch.io/jam/g4c-ggj-2026/rate/4433234"},{"label":"GGJ Next 各组获奖记录","url":"https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners"}]
---

<span id="今天还要多种一块田吗" aria-hidden="true"></span>

## 当单日结算只看最短的那块板

傍晚准备点下“结束今天”前，如果村庄的仓库里堆满了作物，水却只剩最后一格，手牌里那张高额产粮卡未必能保住当晚的平安。根据作者在游戏规则中的设定，牌局首日起手五张卡牌，之后每日补充两张；每天结束结算时，系统会逐一检查作物、水、阳光与人口四项储备，只要其中任意一项跌至零，村庄就会损失一点生命，累计耗尽三点生命便宣告失败。因此，按下回合结束键本身就是一道需要权衡的决策：玩家有机会在结算触发前，先审视面板上哪条储备正处于最脆弱的边缘。[作者的日末规则](https://yelzy.itch.io/cards-of-survival)

<span id="两座库存相同的村庄" aria-hidden="true"></span>

## 八点总库存下的两种分配路径

为了看清短板效应如何左右生存，本站设计了一个纸面算例来演示阈值边界：假设甲、乙两座村庄的初始四项资源同为 `[1, 1, 2, 2]`，本轮各自获得两点自由分配额度。甲村庄选择将两点全部投入作物，使库存变为 `[3, 1, 2, 2]`；乙村庄则拆开额度，给作物和水各补一点，调整为 `[2, 2, 2, 2]`。随后模拟一次随机冲击——从对应四项资源的四张纸条中抽取一张，令命中项减少一点。若此时抽中水，甲村庄的水储备将直接归零并触发扣血，而乙村庄无论抽中哪一张都能安然度过当晚。两座村庄的总库存同为八点，但在结算节点真正决定生死的，并不是总量有多高，而是哪一次抽取会让某项资源触及零点。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/cards-water-risk-zh.webp" width="900" height="570" loading="lazy" decoding="async" alt="两村各有八点库存，甲有一点水、乙有两点。本轮各减一点水后，只有甲触发掉血。">
  <figcaption>本站纸面算例。观察水这一行，其他三种储备在这次抽取中保持原值。</figcaption>
</figure>

需要说明的是，四类冲击概率均等且每次固定扣减一点，均属于本站用于剖析阈值机制的练习假设。倘若下一场灾害已经明确预告只会削减作物，那么集中资源堆高单科储备的策略价值便会随之改变。开发者在设计自己的卡牌界面时，不妨在正式结算前向试玩者抛出一个问题：“刚才打出的哪张牌消除了哪一种危险？”借此检验玩家能否仅凭当前界面呈现的信息做出准确判断。

<span id="作品为什么让灾害进入牌局" aria-hidden="true"></span>

## 灾害随机性与当下行动空间的平衡

在提交说明中，开发团队提到创作灵感源于长辈关于饥饿、灾害与生存的记忆，并据此选定了 Outgrow Hunger 这一主题。对局中的随机事件让玩家无法对明天的丰收做出确定承诺，而清晰可见的资源面板则把注意力拉回今天仍可操作的补救空间。该作获得了 2026 年 GGJ Next Expert 组菲律宾 Best National Game 奖项，本文的机制解读均依据作者发布的浏览器版规则与提交自述整理。[创作缘起](https://itch.io/jam/g4c-ggj-2026/rate/4433234) · [GGJ 官方名单](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners)
