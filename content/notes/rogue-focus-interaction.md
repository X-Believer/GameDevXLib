---
title: "两个宝箱同时进入交互范围，提示会跟随哪一个？"
subtitle: "从镜头的球形扫掠到复用提示框，查清这套交互系统怎样选出焦点。"
kind: "课程对读"
group: "ActionRoguelike · 交互设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "交互接口 SweepMulti 视点 碰撞筛选 焦点 提示"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"本地角色与扫掠形状","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68"},{"label":"过滤候选与复用提示","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113"},{"label":"交互请求和目标","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

站在两只相邻宝箱前，小幅度转动镜头，提示可能突然换到另一只。要解释这种手感，先区分“能参与选择的范围”和“多项候选之间如何排序”。

## 从视点得到一个目标

本地控制的 Pawn 才在每次更新时搜索。组件从眼睛位置沿视线发起有半径的球形扫掠，按指定对象通道收集命中。随后清掉旧焦点，遍历结果，找到第一个实现交互接口的 Actor 就停止。源码没有额外计算屏幕中心夹角，也没有为上一帧的目标加权。因此改大半径可能让边缘物体更容易进入候选，却未必让玩家更容易选中正盯着的物体。[本地角色与扫掠形状](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68) [过滤候选与复用提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113)

有焦点时，组件创建或复用同一个提示控件，只更换它的 AttachedActor；没有焦点就移出视口。按交互键时把当下的焦点随请求交给服务端，最终由接口执行具体行为。调试时应分别记录“画面提示的对象”和“按下瞬间的对象”，尤其是镜头还在转动时。[过滤候选与复用提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113) [交互请求和目标](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131)

## 让一次对比能检验选择规则

把两个可交互物放在近似距离，一个居中、一个偏侧。慢慢横移，记录候选顺序和最终焦点。如果目标设计确实偏好屏幕中心，可以先用同样的扫掠收集候选，再按视线夹角与距离评分，并在分差很小时保留旧焦点。这个改动作用于选谁，独立于提示框绘制。

## 对读位置

课程字幕定位到Lecture 4 第 02 节 09:07 的视点读取、Lecture 18 第 03 节 10:45 的碰撞通道、Lecture 19 第 02 节 13:13 的网络查询分工。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
