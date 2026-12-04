---
title: "角色明明在面前，为什么距离一变，视野判定就错了？"
subtitle: "从《游戏引擎架构》配套题的两个角色入手，找出点积里悄悄混进来的距离。"
kind: "章节研读"
group: "游戏引擎架构 · 3D 数学习题"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "向量 点积 视锥 归一化 视角 感知"
status: "作者站公开习题对读"
sources: [{"label":"作者站 · 3D Math Problems 第 2 题","url":"https://www.gameenginebook.com/resources/GEA_MathProblems.pdf"},{"label":"书籍当前目录与 3D 数学章节","url":"https://www.gameenginebook.com/toc.html"}]
---

两名目标站在哨兵身前同一条射线上。远处那位退得更远，方向和原来完全一样。如果只有远处那位通过了角度判定，就可以怀疑程序把位移长度混进了角度。下面把哨兵朝向和两名目标摆到同一张坐标图上，再用配套题的点积计算验证。

## 把“朝哪边”从“有多远”中取出来

书站公开的第 2 题给出两个角色的位置和朝向，要求判定目标是否落在观察者的视锥中。只看前方半平面时，朝向与位移的点积取正就够了。若希望把视野限在左右各 45°，就要比较方向夹角；此时直接对未归一化的位移使用同一余弦阈值，会让距离影响结果。[配套题第 2 题](https://www.gameenginebook.com/resources/GEA_MathProblems.pdf#page=3)

## 同一条射线上放两个目标

让观察者位于原点，朝向 (1,0)。目标 A 在 (1,2)，目标 B 在 (10,20)，它们方向相同。两者的方向余弦都是 1/√5，约 0.447，小于 cos(45°) 约 0.707，两个都在视锥外。如果用原始点积比较，得到的是 1 和 10，两个都会被误收。再把 A 移到 (0.1,0.2)，错误实现甚至会让同一方向上的结果翻转。这三组坐标是本站算例。

```cpp
// UE 平面视野示例。先用安全归一化移除距离和角色俯仰的影响。
const FVector ToTarget = (Target - Eye).GetSafeNormal2D();
const FVector Look = Forward.GetSafeNormal2D();
// 目标重合或朝向退化时，这里约定交给其他感知规则处理。
const bool bInside = !ToTarget.IsNearlyZero() && !Look.IsNearlyZero()
    && FVector::DotProduct(Look, ToTarget) >= FMath::Cos(HalfAngleRadians);
```

![A 为 (1,2)，B 为 (10,20)，共线且都在 45 度阈值的上方。](/labs/archive-figures/book-gea-vision-cone-zh.svg)

*本站几何示意，绘出视锥的上半侧。两个目标都在同一条射线上，角度判定应给出相同结果。*

## 通过视锥后还要判断什么？

这个判定只知道夹角。目标可能在墙后，也可能已经超出感知距离。测试时把“夹角通过”“距离通过”“视线无遮挡”单独记录，才知道 NPC 偶尔隔墙发现玩家应去查哪一步。若需要真正的立体视野，还应保留高度分量；上面的平面实现特意适用于俯视关卡。

