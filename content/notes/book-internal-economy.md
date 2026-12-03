---
title: "把金币奖励翻倍，为什么有时反而让落后者更难追？"
subtitle: "依据 Adams 与 Dormans 的 Internal Economy 出版社样章，用双队账本检查一次奖励如何回流到下一次收益。"
kind: "章节研读"
group: "Game Mechanics · Internal Economy"
categories: ["books", "design"]
sourceAuthors: ["Ernest Adams", "Joris Dormans"]
keywords: "游戏机制 高级游戏设计技术 Internal Economy converter positive feedback 资源经济"
status: "出版社样章对读"
sources: [{"label": "Pearson · 出版社公开样章", "url": "https://ptgmedia.pearsoncmg.com/images/9780321820273/samplepages/0321820274.pdf"}]
---

## 从金币总数追到下一轮收入
这一章讨论资源的生成、消耗、转换和交易，以及这些关系如何影响竞争。读规则时可以从一次奖励开始，追问奖励能买到什么，而购买结果又会改变下一次的哪一项产出。金币换装饰只产生一次消费；金币购买额外采集能力，会改变后面每轮的流入。判断是否形成反馈，需要沿着完整路径走回起点。[出版社样章](https://ptgmedia.pearsoncmg.com/images/9780321820273/samplepages/0321820274.pdf)

## 两队两轮的账本
以下数字来自本站练习。甲乙两队最初分别有 10 和 8 枚金币，每轮固定得到 2 枚。机器售价 10 枚，买入后从下一轮额外产出 2 枚。若甲在第零轮买机器，第一轮结束双方的现金是 4 和 10。单看现金会以为乙反超。将机器也记入资产并记录下一轮收入，才知道甲已获得产能，乙此时也有机会投资。价格、买入时机、下一轮是否结算分别会改变差距持续多久。

## 怎样验证追赶机制？
保持初始资源、商店价格和结算顺序不变，只让落后方每轮多得到一枚金币。明确以现金、产能还是总资产判断“落后”，然后连续记四轮。若只看现金，刚花光钱投资的领先者也可能意外领到补贴。这个反例提示设计者把奖励依据和真正想平衡的优势写在两列，再检查奖励是否落在正确的队伍手里。
