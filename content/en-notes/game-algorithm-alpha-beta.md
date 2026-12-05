---
title: "Minimax and alpha–beta pruning"
subtitle: "A time-limited agent needs a move for a two-player perfect-information board game, accounting for the opponent's best reply."
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Minimax 与 Alpha–Beta 剪枝","Minimax and alpha–beta pruning","AI 与决策","alpha-beta","game development","算法回顾"]
sources: [{"label":"OpenSpiel · Alpha–beta implementation","url":"https://github.com/google-deepmind/open_spiel/blob/master/open_spiel/algorithms/minimax.cc"}]
---

## Where it fits

A time-limited agent needs a move for a two-player perfect-information board game, accounting for the opponent's best reply.

## How it works

Alternate max and min layers and propagate bounds. Once the search window closes, unexplored siblings cannot change the ancestor's choice.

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

## A test to run

Shuffle move ordering and compare scores and node counts. Exact values stay equal while better ordering usually prunes earlier. [OpenSpiel · Alpha–beta implementation](https://github.com/google-deepmind/open_spiel/blob/master/open_spiel/algorithms/minimax.cc)
