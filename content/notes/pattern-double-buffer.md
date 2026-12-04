---
title: "一排提示灯为什么有时一帧全亮，有时要两帧？"
subtitle: "读写缓冲分开以后，更新顺序就不必替玩法决定传播速度。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "双缓冲 快照 同帧传播 因果 Double Buffer"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Not just for graphics 与 Buffered slaps","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/double-buffer.markdown#L287-L424"}]
---

三盏灯排在一起，左边的 A 先亮，中间 B 读 A，右边 C 读 B。第一帧末就看到三盏全亮时，可以检查 C 是否读到了 B 本帧刚写出的状态。要让信号每帧只走一格，每次更新都得从同一份上一帧状态读。

## 一帧读取的是哪个时刻？

双缓冲不仅用于展示画面。Nystrom 在角色互动的例子里展示了这样一种问题：一个角色读到了上一个角色刚在本帧写进去的状态，结果会依赖对象的更新顺序。若玩法想让每个角色都依据上一帧行动，就应明确定义所有人共享的读取时刻。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/double-buffer.markdown#L287-L424)

## 用三盏灯检验两种语义

本站做了一个可复算的小实验。A 初始常亮，B 每帧读取 A，C 每帧读取 B。直接读写原数组时，按 B、C 更新，第一帧结束 B 和 C 都亮了；改成 C、B，第一帧只有 B 亮。每帧先取快照后，两种顺序都在第一帧得到 B 亮、C 灭，第二帧才轮到 C 亮。两种实现都能点亮整排灯，但它们表达了不同的因果关系。

![原数组按 B、C 更新时第一帧全亮。反转顺序或使用快照时，第一帧只有 A 和 B 亮。](/labs/archive-figures/pattern-double-buffer-zh.svg)

*本站算例示意。金色表示灯已亮。快照用上一帧统一读数，交换 B 和 C 的更新顺序仍得到相同序列。*

## 快照之外还有什么需要交接？

如果读取侧已经稳定，写入侧的两个动作仍可能争改同一目标。例如两台开关同时写 C 的亮度，这还需要额外约定优先级、最大值或累加方式。写测试时因此可以分开观察“每个对象读到了哪一帧”和“多次写入最后怎样合并”。双缓冲解决前者，不会自动替设计师决定后者。
