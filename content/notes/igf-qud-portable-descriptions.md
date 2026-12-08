---
title: "《Caves of Qud》里门也能说话，写物品描述时哪些词最危险？"
subtitle: "Jason Grinblat 与 Brian Bucklew 的 IGF 访谈，把组件组合的问题延伸到文案。世界会动，句子也要经得起换场景。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2025"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Jason Grinblat","Brian Bucklew"]
keywords: "Caves of Qud 程序生成 组合系统 互动叙事 物品描述 世界状态 村庄生成 GDC"
status: "IGF 系列文字访谈专题研读 · 组件与叙述，附往届 GDC 村庄生成演讲"
sources: [{"label":"开发者访谈 · 模块组合、手写叙事与生物描述","url":"https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud","interview":{"format":"公开文字访谈","guest":"Jason Grinblat / Brian Bucklew"}},{"label":"GDC 官方 · End-to-End Procedural Generation in Caves of Qud","url":"https://www.youtube.com/watch?v=jV-DZqdKlnE"},{"label":"GDC Vault · 2019 村庄生成演讲及讲者","url":"https://www.gdcvault.com/play/1025914"}]
---

在远未来荒野角色扮演游戏《Caves of Qud》中，玩家会在赶路、交谈和组队时反复查看同一种生物或物件。同一段描述可能最先出现在城镇里，随后又跟着被招募或被带走的实体进入完全不同的地图。在设计文本前，写作者需要先确认玩家究竟在互动的哪一刻读到这段文字，再判断句子里的哪些信息在后续状态变化时依然成立。

<span id="当一扇门获得了智能" aria-hidden="true"></span>

## 当一扇门被赋予独立意识

制作人 Jason Grinblat 曾用一扇门来说明系统组件如何组合。在玩家的日常认知里，门本身意味着分隔空间与控制通行；当游戏系统进一步允许这扇门变成可交流、可交易、甚至可由玩家扮演的有意识存在时，玩家很容易推演出两者叠加后的新用法。把不同功能模块拼装在一起只是第一步，每个组成部分本身还必须带有玩家能直接辨认的个性。[关于组件设计的开发者问答](https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud)

<span id="写下穿着制服站在街角就是作出了两个状态承诺" aria-hidden="true"></span>

## 写下“穿着制服站在街角”，等于作出两项易碎的状态承诺

由于组件组合让实体的去向和状态充满变数，写入静态文本里的特定词汇往往最容易失效。Jason Grinblat 表示，在撰写生物描述时，会刻意回避衣着和所在地点这类可能在游玩过程中发生改变的属性。与此同时，《Caves of Qud》也保留了手写角色、任务与对话，为程序生成内容提供稳定的参照系。将这两者结合来看，写作者可以把笔墨集中于生物独特的质感与举止，而把“此刻穿着什么、正处于哪个位置”交由实际游戏状态去呈现。 [访谈关于生物描述的回答](https://www.gamedeveloper.com/design/encouraging-player-creativity-in-caves-of-qud)若想进一步了解该团队如何组装出游戏中的村庄，可参看两位开发者在 2019 年 GDC 上的另一场演讲。[官方村庄生成演讲](https://www.youtube.com/watch?v=jV-DZqdKlnE)

<span id="用一张搬家清单检查文案" aria-hidden="true"></span>

## 用“搬家清单”排查静态文案中的危险词

对于需要撰写多场景复用描述的开发者，可以尝试一套具体的自检练习。先写下三条可能同时出现在商店、野外和玩家队伍里的生物描述，随后模拟移动角色位置、替换身上装备并改变所属阵营，逐句圈出那些在状态变动后变成假话的词句。排查出的可变属性既可以拆出来交给运行时动态生成，也可以改写为跨越不同场景依然成立的固有特征。修改完成后，还需要对照检查新旧文案是否保持了同等的画面具体度——因为一句永远正确却能套用在所有生物身上的空话，同样无法支撑起令人印象深刻的角色。
