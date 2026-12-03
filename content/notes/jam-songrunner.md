---
title: "平台踩空了，是玩家跳早了，还是音乐和画面错开了？"
subtitle: "SongRunner 把音符做成平台。一次失败，同时牵涉创作、演奏和移动。"
kind: "Jam 作品分析"
group: "GMTK 2025 · Mark’s Favourites"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["MattGoode"]
keywords: "音乐同步 单屏平台 音符 延迟 撤销 SongRunner"
status: "评委入选记录与作者说明对读"
sources: [{"label":"SongRunner · 作者发布页","url":"https://mattgoode.itch.io/songrunner"},{"label":"GMTK 2025 · Mark’s Favourites","url":"https://itch.io/jam/gmtk-2025/results"}]
---

## 铺路的人也是演奏者

玩家使用数字键创建平台，左右移动、跳跃，最后让自己的音乐循环成为一条可以通过的路。作者还提供独立的“撤销最后一个音符”和重置关卡操作，并特别提醒，网页版本的音乐同步可能受浏览器表现影响。调试这类作品时，“听见了”“平台出现了”“角色碰到了”是三个值得分别观测的时刻。[作者作品页](https://mattgoode.itch.io/songrunner)

## 怎样找到落差究竟发生在哪一层？

在自己的原型里安排固定四拍，第三拍生成同一块测试平台。把输入时间、对应音乐拍号、平台开始可碰撞的帧分别记下来。若输入稳定落在第三拍附近，低帧率下碰撞却总晚一帧，单纯放宽按键窗口并不会修好这次落空。反过来，若碰撞与画面一致，但声音固定偏迟，玩家可能会主动按早；输入日志里看见的“抢拍”只是补偿。

## 给编辑错误留一条短路

玩家铺错最后一块时，只撤回最后一个音符，前面有价值的节奏与路线仍然保留。整关重置适合重新构思。用自己的原型记录一次纠错需要重演多少拍，就能判断失败成本到底来自解谜，还是来自重复录入。

SongRunner 入选 2025 年 Mark’s Favourites；该栏多部作品并列。本文的机制依据为作者公开说明。[主办方榜单](https://itch.io/jam/gmtk-2025/results)
