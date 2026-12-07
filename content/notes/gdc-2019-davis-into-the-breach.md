---
title: "让玩家提前看见敌人的攻击，战棋还能怎么制造压力？"
subtitle: "Matthew Davis 复盘《陷阵之志》，追踪攻击预告如何改变保护目标、战斗胜负与武器设计。"
year: "2019"
kind: "GDC 精读"
group: "GDC 2019"
categories: ["gdc","design"]
speakers: ["Matthew Davis"]
keywords: ["陷阵之志","Into the Breach","战棋","攻击预告","界面可读性","确定性","游戏设计复盘"]
status: "讲义精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://www.gdcvault.com/play/1026333/-Into-the-Breach-Design"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=s_I07Iq_2XM"},{"label":"Matthew Davis · 原始讲义","url":"https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf"},{"label":"Subset Games · 游戏主页","url":"https://subsetgames.com/itb.html"}]
related: ["tga-2018-into-the-breach","gdc-2019","gdc-2025-perry-ufo-50"]
---

一只巨虫已经瞄准居民楼。机甲的火炮打不死它，却能把它顶到旁边一格，让原本会命中建筑的攻击落空。《陷阵之志》把敌人这回合要打哪里提前摆在棋盘上，玩家因此可以为一个动作预想结果。Matthew Davis 在 GDC 2019 的复盘里追问，选定这条规则之后，还有哪些战棋惯例值得保留。本文按原始讲义研读，录像可以对照原型与成品之间的取舍。[官方讲义](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf) · [Subset Games 游戏主页](https://subsetgames.com/itb.html)

## 预告一旦可信，胜负条件也跟着变

早期原型已经有攻击预告和建筑伤害，团队还尝试在时间和回合顺序上增加变化。Davis 的判断是，这些方案增加了要记的规则，决策深度并没有跟上。保留确定性的回合结算以后，敌人瞄准哪栋楼成了玩家能处理的具体问题。加入需要保护的目标，再把获胜条件做成守住若干回合，非致命武器就有了稳定的用途。击杀可以解决威胁，推开敌人、挡住射线或为另一个单位挪出行动空间同样可以救下建筑。[讲义第 10–27 页](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=10)

## 先看一眼棋盘装不装得下这把武器

团队需要同时画清楚每个敌人的目标和攻击类型，于是讲义把攻击收束到火炮、近战和投射物，并以正交方向瞄准、稳定的敌人属性来压低识别成本。新武器如果要读几层菜单才能知道打哪，代价会在每个回合发生。复盘也追踪到战略层：大地图让城市变得抽象，小地图版本又背上含糊的失败条件和研究系统。最后的岛屿结构和更少的资源，把注意力拉回玩家能看见的风险与回报。[讲义第 28–46 页](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf#page=28)

## 用一盘小战斗验证玩家读懂了什么

拿一张六乘六棋盘，放三台机甲、两只虫子和两个必须保护的目标。给一台机甲一把带位移的低伤害武器，再让玩家在点击确认前说出所有攻击会落到哪里。若大家能说出目标却漏掉击退后的连锁伤害，先把移动后的攻击箭头和结算顺序同时预览出来。若每个人都只能找到同一个安全解，尝试让两种方案分别牺牲机甲血量或次要建筑。保留可信的预告，再观察不同玩家愿意承担的代价，能判断这盘是单解谜题还是在产生战术取舍。
