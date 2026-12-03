---
title: "《S.A.M.》里被克制的一方击中对手，为什么仍然有用？"
subtitle: "对照斯科普里站获奖名单、团队规则和技术复盘，拆开摘掉面具与造成伤害这两种战果。"
kind: "Jam 作品分析"
group: "Global Game Jam · 北马其顿斯科普里站"
year: "2026"
categories: ["jams","design"]
sourceAuthors: ["Team CBT","Tomislav Ignjatov"]
keywords: "面具 S.A.M. 竞技场 克制 石头剪刀布 多人游戏 斯科普里"
status: "作者材料与评选记录对读"
sources: [{"label":"作者规则与发行页","url":"https://lorddeathunter.itch.io/sam"},{"label":"MGI 主办方奖单","url":"https://www.linkedin.com/posts/mgimk_mgi-macedonia-ggjskopje2025-activity-7426914346552856578-l9bd"},{"label":"参赛者工程复盘","url":"https://blog.codechem.com/what-s-behind-all-those-masks-game-jam"}]
---

## 先看命中究竟改了什么

这是一款联网竞技场原型。场上的面具赋予持有者能力，主要攻击动作是把自己的面具投出去。三个大类形成循环：动物克灵体，灵体克机器，机器克动物。作者说明的细节很重要。击中相同类型或克制自己的对手，都能摘掉对方的面具。击中被自己克制的对手，会同时摘面具和造成伤害。[作者规则](https://lorddeathunter.itch.io/sam)

假设动物面具玩家面前有一位灵体对手和一位机器对手。对付灵体有伤害收益，向机器出手仍可剥离其能力。于是“打谁”除了查克制表，还要考虑能否命中，以及此刻拿掉谁的能力更有价值。规则保留了劣势对局中的一项明确回报，让处于劣势的人仍然有操作问题可解。这里推演的是作者公布的命中规则，基础伤害和拾取节奏未作数值猜测。[团队说明](https://lorddeathunter.itch.io/sam)

## 克制表同时需要三种反馈

如果竞技场只显示血量变化，一次成功摘掉面具、却没有扣血的投掷，很容易被误认成命中判定失灵。在自己的小原型里，可以让玩家看到投出的类型、目标掉落的面具，以及额外伤害这三件事，再试着分别关闭其中一种反馈。请观察者在慢放前先判断刚才是什么配对。答不出来时优先修改辨识方式。这是从规则推导的测试设计，原版视听效果需要另行上机观察。

CodeChem 的参赛回顾记载游戏使用 Godot，采用服务器支持的在线竞技场模式。斯科普里当地组织者 Macedonian Games Industry Association 在正式名单中将 Team CBT 的 SAM 列为 2026 站点 Best Game。本文核对了奖单、参赛者回顾和作者项目页，未连接服务器实际对战。[主办方奖项](https://www.linkedin.com/posts/mgimk_mgi-macedonia-ggjskopje2025-activity-7426914346552856578-l9bd) · [参赛回顾](https://blog.codechem.com/what-s-behind-all-those-masks-game-jam)
