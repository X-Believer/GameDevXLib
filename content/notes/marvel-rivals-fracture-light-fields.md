---
title: "《漫威争锋》的墙碎了，为什么光还像被墙挡着？"
subtitle: "网易团队把 Chaos 的碎块和 Lumen 需要的距离场对齐，一面墙由此揭开了两套引擎系统之间的依赖。"
kind: "开发者访谈"
group: "Unreal Engine · 网易互娱"
year: "2025"
categories: ["industry","engine"]
sourceAuthors: ["Epic Games"]
interviewees: ["阮伟康"]
keywords: "漫威争锋 Marvel Rivals Chaos Geometry Collection Lumen 软件光追 距离场 动态光照 环境破坏"
status: "文字访谈专题研读 · 场景破坏与软件光追"
sources: [{"label":"网易首席技术策划阮伟康谈场景破坏与距离场","url":"https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN","interview":{"format":"公开文字访谈","guest":"阮伟康"}}]
---

## 玩家打开了缺口，渲染器怎样得知新形状？

《漫威争锋》的玩家组成队伍，用英雄能力争夺场上的位置。原本遮住一条巷道的墙塌下来以后，玩家可以从缺口看见另一侧的目标，队友也能重新判断从哪里靠近。对技术美术而言，这一次破坏要同时写进地形碰撞和承担光照的几何表示，才能让缺口在运动、视线和明暗上说得通。

墙身坍塌之后，玩家从缺口看到的天空和室内应该亮起来的区域，都取决于建筑的新轮廓。阮伟康回忆，团队升级 UE5 时采用的软件光线追踪路径依赖距离场，而当时 Chaos 使用的 Geometry Collection 资产无法生成所需的距离场。资产可以碎得很漂亮，同时出现漏光或破碎后的光照更新错误。这段经验有明确的引擎版本和渲染路径背景。[原访谈中关于 Lumen 和 Chaos 的问答](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

## 让计算照明的形状跟上参与破坏的碎块

团队在切割阶段把建筑的简化碰撞体转成静态网格体，和建筑一并切割，并给这些碎块赋予相近的材质颜色。每块可以生成距离场的静态网格体与对应的 GC 碎块组合，静态网格体自身的可见渲染则被隐藏。可见的墙、可碰撞的墙以及光照计算参考的墙各有表达，制作工具负责维持它们的对应关系。[阮伟康描述资产加工步骤](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

## 在自己的关卡里留下两张诊断图

可以在同一机位记录破坏前后的正常画面和距离场可视化，墙后放一块易于比较明暗的浅色地面。若画面里已开洞，距离场里仍是一整面墙，就先沿资产生成、碎块变换和组件更新追查。若两张图里的洞口一致，再检查光照设置。这个练习的价值在于用一次观察决定下一步该查哪套系统。
