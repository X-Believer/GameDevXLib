---
title: "蓄水池抽样"
subtitle: "道具生成器扫描流式关卡数据，想从未知长度的合法点流中等概率挑一个点。"
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["蓄水池抽样","Reservoir sampling","程序化生成","reservoir","game development","算法回顾"]
sources: [{"label":"Jeffrey S. Vitter · Random sampling with a reservoir","url":"https://dl.acm.org/doi/10.1145/3147.3165"}]
---

## 开发场景

道具生成器扫描流式关卡数据，想从未知长度的合法点流中等概率挑一个点。

## 算法原理

对第 i 个合法点以 1/i 的概率替换当前样本。第 j 个点被选中后持续存活到最后的概率与它原来的位置无关。

```text
sample = none; count = 0
for value in valid_stream:
  count += 1
  if uniform_integer(1, count) == 1: sample = value
return sample
```

## 怎么复验

让生成器用不同顺序报告同一批点，多种种子下检查频率。重放要求候选顺序和随机源一致。 [Jeffrey S. Vitter · Random sampling with a reservoir](https://dl.acm.org/doi/10.1145/3147.3165)
