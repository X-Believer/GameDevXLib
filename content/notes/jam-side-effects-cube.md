---
title: "魔方转回原位，为什么花已经变成了另一种东西？"
subtitle: "空间位置可以还原，物体经历过的环境效果却可能留下历史。"
kind: "Jam 作品分析"
group: "GMTK 2025 · Mark’s Favourites"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["SlamDan", "JonShmon", "Barnaff", "SirNewton", "Sham", "MudiDudi"]
keywords: "魔方 状态机 非交换 操作顺序 空间解谜"
status: "评委入选记录与作者说明对读"
sources: [{"label":"SIDE EFFECTS · 作者发布页","url":"https://slamdan.itch.io/side-effects"},{"label":"GMTK 2025 · Mark’s Favourites","url":"https://itch.io/jam/gmtk-2025/results"}]
---

## “在哪一面”和“变成了什么”要分开记

旋转 2×2×2 方块的行列，会把物体送往不同面。每个面的效果由图标提示，作者以植物说明先后次序的影响：先水后阳光能开花，反过来会得到别的结果。最终要让所有物体变成目标形态，并落在同一面。仅看最后的方块朝向，无法推断物体一路经历了什么。[作者作品页](https://slamdan.itch.io/side-effects)

## 为什么逆向转一下不能当作撤销？

在一个简化原型中，用纸片记录种子、发芽、开花三个状态，再用另一枚标记记录它的位置。转一格时先移动，再根据新位置应用一次效果。把方块反向转回，位置可能恢复，返回途中却又碰到一种效果。若要给玩家提供真正的撤销，应恢复两份状态，而且要能撤回连锁变化；依靠反向操作只还原了其中一份。

## 看懂输在哪一步

让玩家尝试两个方向相反的两步序列，动手前先指出每步之后物体在哪一面、会是什么形态。位置预测准确而形态经常猜错，优先补充可见的变化反馈。两项都预测对、最后仍凑不到同一面时，空间安排才是这个谜题真正发挥作用的地方。

SIDE EFFECTS 入选 2025 年 Mark’s Favourites；该栏多部作品并列。本文的机制依据为作者公开说明。[主办方榜单](https://itch.io/jam/gmtk-2025/results)
