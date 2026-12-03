---
title: "复用一个伤害数字时，为什么它会跟着上一名角色走？"
subtitle: "从浮字的目标、计时器和隐藏状态，理解对象池交还的究竟是一块内存还是一个干净对象。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "对象池 引用 生命周期 延迟回调 Object Pool"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Reused objects aren’t automatically cleared","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235"}]
---

## 地址还在，语义已经换了

Nystrom 在对象池一章提醒，旧对象的字段往往含有看似合理的值，反而比未初始化的随机内容更难发现。对象留在池里时，它保存的引用还可能延长其他对象的生命周期。设想一枚伤害浮字先追踪角色甲，收回后立即显示在乙身上。如果第二次只更新文字和颜色，旧目标仍然存在，浮字就可能突然跑回甲头顶。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235)

## 为什么“停止显示”还不够？

本站例子给每次借出一个递增编号。第一次编号 8 的浮字启动一秒后的淡出回调；半秒后它被回收，以编号 9 再次展示。即使目标已经换成乙，旧回调仍可能把第 9 次展示隐藏。回收时需要解除已知订阅或定时器，对于可能已排队的回调，再比较它记下的借出编号与当前编号。一个修正清理资源，另一个保护后来借用者的状态。

## 一次强制复用就能暴露问题

把测试池容量设为一，先显示红色负数贴着甲移动，再显示绿色正数贴着乙移动。依次检查空间归属、颜色、旧回调到期后的可见性，以及回收后是否仍引用甲。这个测试成本比等真实战斗恰好重用同一实例低，也比只盯着分配次数更能判断对象池是否可用。
