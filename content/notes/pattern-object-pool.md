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

<span id="地址还在语义已经换了" aria-hidden="true"></span>
## 残留状态与跨借用回调的交织

在战斗界面中复用伤害浮字时，一块内存地址可能前后承担了完全不同的显示任务。按设想，一枚伤害浮字先跟随角色甲移动，回收进对象池后紧接着显示在角色乙上方；如果第二次借用只刷新文字内容与颜色，而没有清理上一轮遗留的追踪目标，这枚浮字就可能突然跳回角色甲头顶。Nystrom 在对象池一章曾指出，旧对象残留的字段往往带有看似合理的数值，这使它们有时比未初始化的随机数据更隐蔽，同时池中闲置对象持有的引用还可能延长其他对象的生命周期。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/object-pool.markdown#L199-L235)



## 为什么“停止显示”还不够？

只把上一条浮字设为隐藏，并不能彻底隔绝旧周期的影响。本站示例为每次借出分配一个递增的编号：编号为 8 的浮字在展示时排定了一秒后的淡出回调，但半秒后该实例就被回收，并以编号 9 再次出现在角色乙身上；即便目标已经切换，先前排队的旧回调到期后仍可能把编号 9 的展示隐藏。因此，回收阶段需要解除已知的订阅和定时器，而对于可能已经进入队列的回调，执行前还应比对其携带的借出编号与当前编号——前者负责释放旧资源，后者负责守护后续借用者的状态。

<span id="一次强制复用就能暴露问题" aria-hidden="true"></span>
## 用单槽池验证复用边界

与其被动等待真实战斗恰好命中同一实例，不如在测试中把对象池容量设为 1，主动触发一次确定性的复用。测试时先让浮字以红色负数跟随角色甲移动，再切换为绿色正数跟随角色乙移动，随后依次核对浮字的空间归属、颜色表现、原定淡出时间到达后的可见性，以及回收后是否仍保留对角色甲的引用。这种做法的测试成本低于依赖随机战斗触发复用，也比单纯盯着内存分配次数更能说明对象池是否真正可用。
