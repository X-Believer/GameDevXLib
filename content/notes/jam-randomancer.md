---
title: "Randomancer 把一次掷骰拆成了哪两个决定？"
subtitle: "从 GMTK 2022 总榜第一的五路防守游戏，分析随机结果揭晓前后玩家分别能控制什么。"
kind: "Jam 作品分析"
group: "GMTK 2022"
categories: ["jams", "design"]
sourceAuthors: ["Riuku", "Reaktori", "Woffelson"]
keywords: "GMTK dice lane defense random input output randomness"
status: "榜单与作者规则对读"
sources: [{"label": "GMTK 2022 评选结果", "url": "https://itch.io/jam/gmtk-jam-2022/results"}, {"label": "作者作品页及操作规则", "url": "https://riuku.itch.io/randomancer"}]
---

## 先投掷，再部署
作品要求玩家从托盘拖出骰子，向场上投掷，随后把掷出的单位种在五条路线中的一条。第一次操作已经能用骰子撞击敌人，部署时还能直接压住敌人。这样，每次掷骰都有三个可以单独观察的结果：投掷的即时收益、揭晓的单位、给单位选择的位置。即使单位不理想，玩家仍有一次调整防线的机会。[作者规则](https://riuku.itch.io/randomancer)

## 排名能说明多少？
2022 年赛事页记载本作有 66 份评分，Overall 第一，Enjoyment 第二，Creativity 第八。作品页另有面向日常访客的评分和后续版本。这两种样本要分开；也不能从排名反推出某项机制贡献了多少分。[当届结果](https://itch.io/jam/gmtk-jam-2022/results)

## 一个可以在纸上复现的删减实验
画五条路线，把敌人放在第一、三、五路。两套规则使用相同的三次骰面顺序。第一套允许看清单位后再选路线，第二套要求掷骰前锁定路线。记录每次看到点数后是否想换到另一条路线，再记录锁定版本里有几次只能等待。这个对照把“改变随机概率”和“给结果一次补救机会”拆成两个可以独立调节的设计参数。
