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

## 今天还要多种一块田吗？

卡牌摆在面前，村庄的作物已经宽裕，水却快见底了。这时一张增加作物的牌，即使给得很多，也可能救不了这一晚。作者的规则很具体：首日五张牌，此后每天补两张。作物、水、阳光、人口中的任意一项在日末降到零，就会损失一点生命，三点生命用尽即告结束。“结束今天”因而是一项主动决策：按下它之前，玩家有机会看清哪条储备最脆弱。[作者的日末规则](https://yelzy.itch.io/cards-of-survival)

## 两座库存相同的村庄

可以用四张纸条做一个小实验。两座村庄的资源都从 `[1, 1, 2, 2]` 开始，本轮额外得两点。甲把两点都给作物，得到 `[3, 1, 2, 2]`；乙分别补作物和水，得到 `[2, 2, 2, 2]`。现在抽一张纸条，对应资源降低一点。四种抽法中，甲有一种会掉血，乙在这四种情况下都能过夜。两边总库存同为八点，玩家需要观察的却是离零最近的那一格。

这是本站用来解释阈值的模型。四类冲击等概率、每次只减一点，都是练习条件。若下一场灾害已经明示只影响作物，集中投入的价值就会改变。做自己的卡牌界面时，可以让试玩者在结算前指出“哪张牌消除了哪一种危险”，看他能否仅凭现有信息回答。

## 作品为什么让灾害进入牌局？

团队在提交说明中谈到长辈关于饥饿、灾害和生存的记忆，选择了 Outgrow Hunger 主题。随机性让玩家无法许诺明日丰收，资源面板则给了今天尚能采取的行动。该作获 2026 年 GGJ Next **Expert 组菲律宾 Best National Game**。这里的读法来自作者发布的浏览器版规则与提交自述。[创作缘起](https://itch.io/jam/g4c-ggj-2026/rate/4433234) · [GGJ 官方名单](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners)

