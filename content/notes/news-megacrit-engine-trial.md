---
title: "先做一款三周小游戏，再把《杀戮尖塔 2》搬到 Godot"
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

在决定将《杀戮尖塔 2》（Slay the Spire 2）迁移至 Godot 之前，Mega Crit 先用一款名为《Dancing Duelists》的三周原型回答了一个最核心的问题：一个此前完全没有 Godot 使用经验的团队，能否顺利迁移引擎？



## 一篇报道确认的是哪个时刻？

2023 年，Unity 运行时收费争议成为整个游戏行业的焦点。到了 2024 年 4 月，Justin Carter 在 Game Developer 上正式报道了《杀戮尖塔 2》转向 Godot 的消息。 [Game Developer 原报道](https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity)不过，对已经积累了成熟工具链与开发习惯的团队来说，更换引擎从来不是单纯的商业决定，更是一次高风险的技术与协作验证。

<span id="他们用三周换来了哪类证据" aria-hidden="true"></span>

## 三周原型验证了什么？

联合创始人 Casey Yano 在团队 2025 年的问答中透露，Mega Crit 原本并未使用过 Godot。为了在全盘迁移前摸清底牌，他们没有直接拿庞大的续作开刀，而是花三周时间制作了一款卡组构筑自动对战 Game Jam 原型《Dancing Duelists》，并于 2023 年 10 月发布。这款小体量作品的核心目的之一，就是实地评估团队向 Godot 迁移的可行性——用极低的试错成本，把引擎上手难度、卡牌逻辑跑通以及基础打包交付的风险提前暴露出来。 [原型回顾](https://megacrit.com/news/2025-2-12-neowsletter-issue-7/)

三周原型跑通了基础能力验证，但正式续作的迁移依然需要扎实的工程推进。公开材料中并未给出《杀戮尖塔 2》完整的迁移总周期，不过根据团队 2024 年 9 月的月报，当时续作已经完成移植并趋于稳定，私下测试也已持续了大约四个月，开发重心正式转向内容制作，同时仍在持续推进性能优化与兼容性打磨。 [移植后的开发月报](https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/)

<span id="如果是你的-ue-项目该把哪段流程交给原型" aria-hidden="true"></span>

## 在自己的项目里验证哪段流程？

这种“先用最小闭环验证可行性，再投入主项目迁移”的思路，同样适用于其他正在评估引擎替换的团队。如果你正考虑将自己的虚幻引擎（UE）项目迁往候选引擎，不妨做一次类似的流程走查：挑一张策划日常最常修改的技能卡，让一名成员在候选引擎中调整它的数值，另一名成员则直接拿打包出来的版本，用固定输入复现同一场战斗。整个过程中，详细记录每一步操作、涉及的工具，以及是否必须依赖原程序员介入。首次成功打包交付只能证明团队具备了基础使用能力；只有当另一名成员能够不靠救火、独立重复整套改动与验证流程时，新引擎才算真正具备了支持日常团队协作的条件。这一实战练习是本文给出的流程建议（并非 Mega Crit 公开报告的内容），具体耗时也需要在你自己的项目环境中实测得出。
