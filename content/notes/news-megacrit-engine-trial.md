---
title: "《杀戮尖塔 2》换引擎前，为什么先做了一款跳舞游戏？"
subtitle: "把一篇 2024 年的报道放回开发时间线，可以看见原型回答的问题，以及它还没证明的事。"
kind: "行业报道"
group: "Game Developer · 引擎迁移"
categories: ["industry","engine"]
year: "2024"
sourceAuthors: ["Justin Carter","Mega Crit"]
keywords: "Slay the Spire 2 Godot Unity Dancing Duelists 迁移 生产验证 原型"
status: "报道与开发团队回顾对读"
related: ["gdc-2019-spire"]
sources: [{"label":"Game Developer · 2024 年 4 月报道","url":"https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity"},{"label":"Mega Crit · 2024 年 9 月开发进展","url":"https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/"},{"label":"Casey Yano 回答原型用途","url":"https://megacrit.com/news/2025-2-12-neowsletter-issue-7/"}]
---

## 一篇报道确认的是哪个时刻？

2024 年 4 月，Justin Carter 报道了《杀戮尖塔 2》采用 Godot 的决定，并将其放在 Unity 收费政策引发信任争议的背景下。读到“团队换了引擎”，很容易顺手把它理解为所有资产、工具和平台都已验证。报道能够确认团队的选择；至于它什么时候重新具备稳定产出内容的能力，还要看后续开发记录。[Game Developer 原报道](https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity)

## 他们用三周换来了哪类证据？

Casey Yano 在后来的答问里解释，团队此前没有用 Godot 开发过游戏。《Dancing Duelists》是他们用三周做出来的卡组构筑自动对战原型，用来评估转向 Godot 的可行性。再读 2024 年 9 月的团队月报，会看见另一层证据：续作已移植并稳定下来，私下测试已进行约四个月，团队重心转向内容生产，同时还在优化性能和设备兼容性。三周是小作品的开发时间，不能用它估算续作整个迁移周期。[原型回顾](https://megacrit.com/news/2025-2-12-neowsletter-issue-7/) · [移植后的开发月报](https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/)

## 如果是你的 UE 项目，该把哪段流程交给原型？

挑一张策划最常修改的技能卡。请一位同事在候选引擎里改一次数值，由另一位同事拿到打包版本，重现一场固定输入的战斗。记录从改数到看到结果经过哪些工具，有没有步骤必须找原程序员帮忙。第一次打包成功证明能交付一个版本，第二个人能独立完成修改才开始说明这条管线适合日常协作。这是本站从报道延伸出的评估方法，具体工时要由自己的项目测量。

