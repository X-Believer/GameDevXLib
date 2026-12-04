---
title: "《地下蚁国》为什么把愿意试错的玩家单独请进测试版？"
subtitle: "Slug Disco 的社区经理记录了一个小团队的发布选择：买了抢先体验的人，对未完成版本的耐心并不相同。"
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry","design"]
sourceAuthors: ["Mike Connor"]
keywords: "地下蚁国 Empires of the Undergrowth Slug Disco 抢先体验 测试分支 社区测试 RTS"
status: "开发成员复盘专题研读"
sources: [{"label":"Mike Connor · Quality over quantity 与 Optional betas 两节","url":"https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access"}]
---

玩《地下蚁国》时，你扩建蚁巢、分配工蚁采食，再把蚁群引向下一场战斗。改动一种蚂蚁的资源需求，会一路改变何时出兵、能不能守住蚁后。愿意为这项改动重新开局的测试者，与想把已有战役打完的抢先体验玩家，需要的是不同的更新节奏。[开发商发布的 Steam 游戏介绍](https://store.steampowered.com/app/463530/Empires_of_the_Undergrowth/)

## 每一次出包都占用了谁的时间？

社区经理 Mike Connor 回顾，小团队制作一个可以发布的完整包，至少要占用一名开发者一天，出现问题还会更久。有的玩家热衷于试验新内容，另一些人在抢先体验阶段付费，仍希望玩到一段相对完整的体验。如果每次平衡数值刚改动就公开更新，两群人的反馈很容易混在一起，开发时间也不断被打包切碎。[Connor 对出包成本和玩家预期的回顾](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

## 同一项更新，可以先回答两个不同的问题

团队通过自愿加入的测试版收集实验功能、平衡改动的反馈。在 2022 年火蚁更新前，他们还把部分能提供细致反馈的成员组织成小组。这种安排让开发者先确认某条规则是否有严重漏洞，再观察更广泛的玩家能否理解内容。经验丰富的测试者擅长指出哪种组合过强，却可能因为早已理解规则而忽略新手第一次看到的障碍。[作者介绍自愿测试与固定小组](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

## 给一次塔防更新写两道不同的验收题

假设你调整了一种工蚁的资源消耗。对测试组发同一个地图和起始资源，问哪一波开始出现滚雪球，以及什么操作触发了它；对首次体验者只给正常的游戏说明，问他在资源见底前能否预测原因。前一组发现的是数值组合，后一组发现的是信息提示。发布时分别回顾这两种答案，会比把所有“太难了”平均成一个满意度数字更容易决定下一步。
