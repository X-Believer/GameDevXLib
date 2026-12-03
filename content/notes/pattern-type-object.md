---
title: "给怪物新增类型时，哪一种变化适合写在数据里？"
subtitle: "把“类型是什么”和“这一只还剩多少血”分开，再检查新行为能否由现有规则表达。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "类型对象 原型数据 怪物配置 Type Object"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Tracking types 与 defining behavior","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260"}]
---

## 一种怪物和一只怪物，各自活多久？

类型对象把一类怪物的共性放进一个可共享的对象。原作者同时指出两个代价：团队要负责管理类型对象的生命周期，而且用数据定义新行为往往比改数值困难。假设两个冰精灵从同一份类型配置生成，它们可以共享基础生命，却不能共享当前生命。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/type-object.markdown#L202-L260)

## 一个新需求检验配置的表达力

先让策划造出“血量是普通型两倍”的版本，只修改基础值便能测试。再要求“第一次受到火焰后改变行动方式”。后者包含触发条件、一次性状态和行为切换。若现有配置只描述基础生命和速度，加一个倍率字段就无法完整表达它。让运行时记住是否已经触发，再决定选择哪种规则，会比把所有变量塞进共享类型更清楚。

## 在有两只实例时测试热更新

生成两个同类型角色，先只伤害其中一个，再修改类型的基础生命。验收时问两件事：另一个角色有没有误受伤，已生成角色是否应当随类型更新？第二个问题允许项目采用不同约定，但存档和编辑器预览都应遵循同一约定。这样才能保证“新增一行类型数据”不会意外改写正在进行的遭遇。
