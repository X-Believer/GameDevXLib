---
title: "Why Does the First Enemy Keep Spawning When the Monster Table Has Four Rows?"
subtitle: "The sample uses the number of EQS locations when choosing a monster row. Enumerating the possible indices exposes the bias."
kind: "课程对读"
group: "ActionRoguelike · 数据驱动生成"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE EQS monster table random distribution modulo selection primary asset asynchronous load"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Selecting a monster row using location count", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137"}, {"label": "Primary asset identifier", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9"}, {"label": "Spawning and granting actions after load", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

You add three brand-new enemy types to the monster table, jump into playtests, and still see the same familiar enemy spawning over and over. Before reimporting assets or rebuilding data tables, check whether the selection step can actually pick those new rows. Spawning happens in two distinct stages: first the system picks a row, and only then does it request the asset. If the new entries have zero chance of being chosen up front, a healthy loading pipeline will never bring them into the level.

<span id="which-set-supplies-the-random-index" aria-hidden="true"></span>

## When EQS Location Count Sets the Random Bound

In Shuyang Xing’s personal learning commit `be43c84`, the spawner reads every row from the monster table, yet generates its random index using the number of candidate locations returned by EQS, taking that index modulo the monster row count. Meanwhile, the actual spawn transform always uses the very first returned location, leaving the random index unused for positioning.

This couples spatial query results directly to enemy variety. Suppose the monster table contains four rows and EQS returns a single valid location: the random index is forced to `0`, selecting row zero every single time while the other three rows are completely shut out. Even when EQS returns five locations—assuming every index in the range is equally likely—taking `0` through `4` modulo four yields `2, 1, 1, 1` chances, giving row zero twice the odds of any other enemy. The code also only guards against an empty location array; an existing monster table with zero rows still needs a separate check before running a modulo operation. [Selecting a monster row using location count](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137)

Once a monster row is selected, the logic initiates an asynchronous load using an `FPrimaryAssetId`—comprising the `Monsters` primary asset type and the object name—alongside the chosen spawn location; upon completion, the callback resolves the primary data asset via that ID, spawns the corresponding `Actor`, and grants its configured actions to the action component. Because the ID received in the callback is passed through directly via the request delegate binding, observing matching IDs at request and callback time neither proves that the asset loaded successfully nor suffices to isolate where a failure occurred. Instead, diagnostics should log the EQS candidate count, selected row index, and requested `FPrimaryAssetId` upfront, while explicitly verifying inside the callback whether the delegate fires, whether the asset resolves to a valid pointer, and what final `Actor` class gets spawned, thereby narrowing down faults stage by stage. [Primary asset identifier](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9) · [Spawning and granting actions after load](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162)

You do not even need to launch the editor to check the math. Assuming four monster rows and equally likely location indices, you can count every possible outcome directly:

```python
from collections import Counter

def row_weights(location_count):
    return Counter(index % 4 for index in range(location_count))

assert row_weights(1) == {0: 1}  # The other three rows have no chance.
assert row_weights(5) == {0: 2, 1: 1, 2: 1, 3: 1}
```

<span id="measure-selection-before-changing-asset-loading" aria-hidden="true"></span>

## Measure Selection Distribution Before Touching Asset Loading

Before altering your asset loading pipeline, verify the selection behavior with a straightforward four-column tally tracking **location count**, **row count**, **chosen row**, and **final class**.

To verify the sampling skew without coupling side effects, a controlled counting experiment can be set up by fixing the EQS candidate count to 1 against the four-row monster table for repeated draws, then modifying only the monster selection range to span valid table row indices for a direct comparison. Since the integer upper bound of FMath::RandRange is inclusive, the index calculation must occur after guarding that the row count is greater than zero and strictly target 0 to NumRows - 1, avoiding an off-by-one upper bound of NumRows. This comparison can be evaluated cleanly through offline random-number enumeration to confirm uniform selection once decoupled, and if weighted enemy spawning is desired later on, those weights should be authored as explicit fields in the enemy configuration rather than letting terrain candidate counts inadvertently dictate spawn probabilities.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Course Timestamps and Source Reference

To follow the surrounding setup in the course material, check Lecture 27, lesson 1 at `10:25` for monster table configuration, and lesson 3 at `12:36` for spawn locations and the asynchronous load callback. The modulo implementation examined here comes from Shuyang Xing’s personal learning commit `be43c84` rather than Tom Looman’s original course repository or a verified runtime benchmark.
