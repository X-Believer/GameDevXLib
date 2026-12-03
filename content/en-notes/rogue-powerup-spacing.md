---
title: "Three candidate locations passed the pickup query. Why does only one get used?"
subtitle: "Sampling valid positions in a different order can change how many power-ups fit under the same spacing rule."
kind: "课程对读"
group: "ActionRoguelike · 空间布局"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE power-up spawn EQS minimum distance sampling without replacement placement"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Sampling without replacement and minimum spacing", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214"}, {"label": "Attempting a spawn and recording its position", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

A target count of two does not guarantee that a greedy placement routine will place two objects. Each accepted position changes what the next candidate can satisfy.

## Why does the first draw matter?

The callback draws a candidate and immediately removes it from the available array. It rejects the point if it is closer than the minimum distance to any accepted position. Equality passes. The loop stops when it reaches the target count or runs out of candidates. This describes the callback itself; the query bound to it is a separate question. [Sampling without replacement and minimum spacing](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214)

Try positions 0, 6 and 12 on a line, a minimum spacing of 10, and two requested power-ups. Choosing 6 first rejects both endpoints. Choosing 0 first still allows 12. The candidate scores and geometry can remain identical as the random order changes the achieved count. This standalone example fixes the order and models only spacing.

```python
def place(order):
    chosen = []
    for point in order:
        if all(abs(point - other) >= 10 for other in chosen):
            chosen.append(point)  # Reserve positions that pass the spacing test.
        if len(chosen) == 2:
            break
    return chosen

assert place([6, 0, 12]) == [6]
assert place([0, 6, 12]) == [0, 12]
```

## Count actual spawns separately

After accepting a position, the implementation selects a power-up class, calls `SpawnActor`, records the position and increments its counter without checking the returned actor. Track candidates, spacing rejections and successful actor spawns separately. If the design requires a strict count, trying several candidate orders, retaining the best feasible one and reporting any shortfall to the level designer would make that requirement explicit. [Attempting a spawn and recording its position](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223)

## Where to follow along

Lecture 18, lesson 1 covers candidate positions at 07:41 and the spacing check at 09:16. The source links point to Shuyang Xing’s learning commit `be43c84`.
