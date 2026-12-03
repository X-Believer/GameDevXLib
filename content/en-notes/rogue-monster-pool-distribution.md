---
title: "Why does the first enemy keep spawning when the table contains four types?"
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

Three new monsters are present in the table, yet playtests show the familiar enemy again and again. Before reimporting assets, ask whether the selection code can ever choose their rows.

## Which set supplies the random index?

The implementation reads every monster row, chooses a random index from the number of returned EQS locations, and takes that index modulo the row count. The actual spawn position is always the first location. With one location and four monster rows, the only possible row is zero. With five locations and four rows, row zero has two chances to every other row's one. The code checks for at least one location; an existing but empty monster table needs a separate guard. [Selecting a monster row using location count](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137)

After choosing a row, the project requests asynchronous loading using the monster's primary asset ID and a position. The ID includes the Monsters type and object name. Completion resolves that ID, spawns the actor and assigns its configured actions. Logging the requested and resolved ID distinguishes sampling bias from an asset-resolution problem. [Primary asset identifier](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9) · [Spawning and granting actions after load](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162)

For four rows and equally likely location indices, count all possible outcomes directly.

```python
from collections import Counter

def row_weights(location_count):
    return Counter(index % 4 for index in range(location_count))

assert row_weights(1) == {0: 1}  # The other three rows have no chance.
assert row_weights(5) == {0: 2, 1: 1, 2: 1, 3: 1}
```

## Measure selection before changing asset loading

Record location count, row count, chosen row and final class. Fix the candidate position count at one, sample repeatedly, then change only the bound used for monster selection and compare the distribution. If designers want weighted enemies, explicit enemy weights are easier to tune than weights that accidentally depend on location count.

## Where to follow along

Lecture 27, lesson 1 covers monster configuration at 10:25. Lesson 3 covers positions and the asynchronous callback at 12:36. The source links point to Shuyang Xing’s learning commit `be43c84`.
