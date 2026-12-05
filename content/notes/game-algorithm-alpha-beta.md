---
title: "Minimax 与 Alpha–Beta 剪枝"
subtitle: "双人完全信息棋盘游戏要在限时内为 AI 找到落子。先走一步的收益必须连同对手的最佳应对一起评估。"
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Minimax 与 Alpha–Beta 剪枝","Minimax and alpha–beta pruning","AI 与决策","alpha-beta","game development","算法回顾"]
sources: [{"label":"OpenSpiel · Alpha–beta implementation","url":"https://github.com/google-deepmind/open_spiel/blob/master/open_spiel/algorithms/minimax.cc"}]
---

## 开发场景

双人完全信息棋盘游戏要在限时内为 AI 找到落子。先走一步的收益必须连同对手的最佳应对一起评估。

## 算法原理

交替求最大和最小层，保存双方已经能保证的下界和上界。上下界相遇，剩余兄弟分支无法改变上层选择。

```text
search(state, depth, alpha, beta):
  if terminal(state) or depth == 0: return evaluate(state)
  for child in ordered_legal_moves(state):
    value = search(child, depth - 1, alpha, beta)
    if state is max_turn: alpha = max(alpha, value)
    else: beta = min(beta, value)
    if alpha >= beta: break
  return alpha if state is max_turn else beta
```

## 怎么复验

对同一个局面打乱走法顺序，比较得分和访问节点数。准确遍历时得分相同，优秀排序通常能更早剪枝。 [OpenSpiel · Alpha–beta implementation](https://github.com/google-deepmind/open_spiel/blob/master/open_spiel/algorithms/minimax.cc)
