---
title: "节拍关卡为什么既要走到终点，又要刚好踩在最后一拍？"
subtitle: "加入到达时刻以后，单纯寻找最短路线就解决不了整道题。"
kind: "Jam 作品分析"
group: "GMTK 2025 · Mark’s Favourites"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["amptomp", "Max Colet", "tupperwarefan"]
keywords: "节拍 终点 路径长度 输入提示 拍号"
status: "评委入选记录与作者说明对读"
sources: [{"label":"Walk It! · 作者发布页","url":"https://amptomp.itch.io/walk-it"},{"label":"GMTK 2025 · Mark’s Favourites","url":"https://itch.io/jam/gmtk-2025/results"}]
---

## 同一格终点，可以有两个不同结果

Walk It! 的规则很短：提示音后在第一拍开始，用方向键踩着节拍行动，在最后一拍抵达目的地。终点格因此有了时间条件。画面上两条都能走通的路线，可能只有一条在恰当时刻抵达。作品页还记录了部分网页玩家遇到提示音逐渐变小的问题，这会影响玩家判断第一拍。[作者作品页](https://amptomp.itch.io/walk-it)

## 用方格纸解释“到早了”

本站例子设一条路线需要三步，另一条需要五步，并规定从第一拍迈出第一步、第五拍落在出口。若不允许原地停拍，三步路线再短也不能直接满足这道题。若允许停两拍，题目就变成寻找等待位置与时机。对关卡作者来说，是否允许空拍不是一个微小的宽容选项，它会直接改写可行解的集合。

## 别让开局误差伪装成路线错误

让试玩者先在没有障碍的直线上走一遍，记录第一步和最后一步分别落在哪拍。如果每步间隔都稳定，却始终整体错一拍，要先查开局提示与输入生效的关系。若起拍正确、中段反复改变路线后才错开，才适合继续讨论规划负担。

Walk It! 入选 2025 年 Mark’s Favourites；该栏多部作品并列。本文的机制依据为作者公开说明。[主办方榜单](https://itch.io/jam/gmtk-2025/results)
