---
title: "Why Might a Map Spawn Only One Pickup When Three Candidates Exist?"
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

A level design may ask for two pickups and provide three candidate markers along a corridor, yet a test run can end up creating only one. When the center candidate is accepted first and both neighboring markers sit 6 units away, a 10-unit minimum spacing rule forces the system to reject both neighbors. Walking through the exact same set of positions with an end marker drawn first shows which remaining location stays valid.



## Why Does the First Draw Matter?

Inside the pickup completion callback, the logic draws one candidate position at random and immediately removes it from the available array. It then checks the distance against every already-accepted position: if the candidate lies closer than the minimum required distance to any accepted point, it is rejected, whereas a distance equal to the threshold passes. This loop continues until the target count is reached or the candidate pool runs out. Keep in mind that this describes the behavior of the callback itself in the referenced commit; determining which query is bound to trigger it requires checking the actual completion delegate separately. [Sampling without replacement and minimum spacing](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214)

A simple one-dimensional setup illustrates how draw order changes the outcome. Consider three candidate positions at 0, 6, and 12 along a line, with a minimum spacing requirement of 10 and a target of two power-ups. If the callback picks 6 first, both endpoints lie only 6 units away and fail the spacing check, leaving a single pickup. If it picks 0 first instead, 6 is still rejected, but 12 sits 12 units away from 0 and passes, yielding both requested pickups. Even when the level geometry, candidate pool, and individual candidate scores remain completely identical, changing the random seed can alter the final achieved count.

To isolate the spacing constraint with a deterministic traversal order, the following standalone Python snippet models the placement logic without randomness:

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

In the accompanying worked diagram, crosses mark candidates located fewer than ten units away from the first accepted pick. The selection outcomes shown there reflect only the spatial spacing constraint and say nothing about whether the subsequent actor spawn succeeds.

![Choosing 6 first rules out both ends. Choosing 0 first leaves 12 available.](/labs/archive-figures/rogue-powerup-spacing-en.svg)

<span id="count-actual-spawns-separately" aria-hidden="true"></span>

## Count Actual Spawns Separately from Accepted Positions

Once a position passes the spacing check, the implementation selects a power-up class, calls `SpawnActor`, records the position, and increments its counter without verifying the returned actor pointer. For clearer diagnostics during debugging, telemetry or reports should track total candidates, spacing rejections, and successful actor spawns separately.

When a level design requires a strict pickup count, an alternative approach is to evaluate several candidate orderings, retain the best feasible layout, and report any remaining shortfall back to the level designer so the marker placement can be adjusted explicitly. [Attempting a spawn and recording its position](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223)



## Where to Follow Along

To cross-reference the implementation with the course material, check Lecture 18, Lesson 1, which covers candidate positions at 07:41 and the spacing check at 09:16. The corresponding source state is pinned to Shuyang Xing’s personal learning commit `be43c84`.
