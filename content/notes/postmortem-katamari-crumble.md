---
title: "《块魂》的球能一直长大，为什么不能一路碎回原来那么小？"
subtitle: "高桥庆太记录了制作时放弃的一种玩法。球的直径可以缩小，被吸收掉的小物件却未必还能逐一找回来。"
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2004"
categories: ["industry","design"]
sourceAuthors: ["Keita Takahashi"]
keywords: "块魂 Katamari Damacy 高桥庆太 物件生命周期 规模变化 状态可逆性 关卡设计"
status: "开发成员复盘专题研读"
sources: [{"label":"高桥庆太 · 2004 年 12 月原刊，2024 年重发，见 Falling apart","url":"https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-"}]
---

## 直径相同的两个球，里面可能是不同的世界

如果两颗球都是三米大，一颗卷进了垃圾桶，另一颗卷进了招牌，单凭直径无法回答“撞上墙后掉什么”。在《块魂》原始复盘中，高桥庆太提过一个很有诱惑力的构想：一次次碰撞可以让庞大的球不断崩解，缩回很小的尺寸。游戏保留了有限的掉落，但没有把大规模回缩做到底。[原作复盘的 Falling apart 小节](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

## 减负的时刻，也决定了能回头多远

随着球逐渐长大，被包在里层的小物件已不再可见。按作者所述，团队会吸收这些物件、清除相应记录，以减轻处理负担。此时增加一个“缩小直径”按钮并不困难；棘手的是该让哪些旧物件重新出现，以及露出来以后它们应当放在哪里。这个限制正好落在玩法规则与状态保存的交界处。[作者对物件吸收的解释](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

## 用六张纸片决定你的球需要记多久

拿六张写着不同物件的卡片，每卷入两件就把一组卡片扣在桌上，只留下组的总重量。现在分别提出两条规则：“碰撞会掉出最近卷入的一件”和“碰撞能让球回到三分钟前的准确状态”。前者只需最近的记录；后者要求能追溯更早的组合和次序。纸上试过后，再决定程序保存物件历史、只留表面一层，还是调整掉落规则。可见效果很接近的设计，对存档和内存的要求可能相去甚远。
