---
title: "人物能边跑边瞄准，为什么不必为每个组合再造一个状态？"
subtitle: "两条状态轴可以独立演进；同一个按键由谁消费，则仍需要明确的优先级。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "状态机 并行状态 输入消费 State Pattern"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Concurrent State Machines","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492"}]
---

## 有两个独立问题，就先保留两个问题

如果奔跑、站立都允许持有不同装备，用一个枚举记录全部组合，很快会反复写“跑动并持弓”“站立并持弓”之类的逻辑。Nystrom 讨论了同时使用多个状态机，让各自处理所属行为，并特别提到某些情况下需要一方消费输入。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/state.markdown#L444-L492)

## 一个按键可能对两边都有意义

设角色正在移动并打开装备菜单。方向键既能移动角色，也能改菜单选项。直接把输入交给两个状态机，可能让玩家一边选道具一边走下平台。本站示例可以规定，菜单打开时先接收导航输入，只有未消费的输入才进入移动系统。这样的优先关系不一定适用于所有游戏；关键是同一条操作可以在日志里追查到唯一的消费结果。

## 用状态组合做一次小审计

列出“地面或空中”与“空手或持物”四种组合，给每种都输入一次跳跃、切换装备和打开菜单。只在某个组合下出现的重复播放或重复扣费，常说明两个系统都响应了同一个输入。若某个组合根本不允许出现，也应在转移前制止它，避免把纠错工作推给动画或 UI。
