---
title: "同一片树林里，哪些数据能让六千棵树共用？"
subtitle: "将材质、模型与每棵树的位置分摊到不同位置，先算内存，再讨论绘制开销。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "享元 实例化 内存 共享数据 渲染 森林"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · A Thousand Instances 和 The Flyweight Pattern","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/flyweight.markdown#L99-L158"}]
---

## 两棵树长得一样，位置仍然不同

Nystrom 以树林解释共享模型、纹理等内在数据，同时为每棵树保留独有的外在状态。共享成立有一个前提：同一份数据不会被某棵树随手写成只属于它的新状态。譬如让一棵树被选中时发亮，若修改的是所有实例共用的材质参数，整片林子都有可能一起亮起来。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/flyweight.markdown#L99-L158)

## 先把内存账算清楚

本站用一组简化数字估算：六千份各占 1280 字节的数据需要 7,680,000 字节。若 1280 字节的共同内容只存一次，每个实例另需 24 字节，合计为 145,280 字节。这个结果不含容器、对齐、纹理压缩或显卡驱动开销，只用于说明节约来自重复内容的消除。发布数据时应当使用真实资产重新测量。

## 为什么省了内存也不能直接宣布帧率提高？

若每棵树仍单独提交一次绘制，共享网格未必减少绘制调用。验证时可以分两组记录：资源占用与驻留数量，以及绘制提交次数和实例更新成本。只给一棵树改颜色，再验证其他树保持原状，可以顺便检查实例数据的归属。这样一次测试既能发现共享过少，也能发现共享过头。
