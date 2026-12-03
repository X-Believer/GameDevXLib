---
title: "怪物表里明明有四种敌人，为什么老是出现第一种？"
subtitle: "把怪物抽样、EQS 位置和异步加载请求还原成三个独立步骤。"
kind: "课程对读"
group: "ActionRoguelike · 数据驱动生成"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "PrimaryAssetId AssetManager DataTable 随机分布 抽样偏差"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"按位置数选择怪物表项","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137"},{"label":"主资产标识的类型与名称","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9"},{"label":"加载完成后生成并授予动作","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

设计师向表里加了三类新敌人，运行后却似乎只见老面孔。先别急着重新导入资产。生成系统先选种类，再尝试加载；若选项在第一步就没有机会命中，资源加载成功率再高也没有用。

## 找出随机数真正来自哪个集合

个人实现读取全部怪物表行，却按 EQS 返回的位置数量生成随机索引，再对怪物行数取模。真正使用的生成位置始终是第一个位置。当 EQS 只返回一个坐标、怪物表有四行时，索引必为 0，四行中只有首行能被选中。即使有五个位置，对四取模以后首行也比其余三行多一次机会。代码还只检查了位置非空，表存在但零行时需要独立处理。[按位置数选择怪物表项](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137)

选中行以后，项目携带怪物主资产 ID 和坐标发起异步加载。怪物数据给出 Monsters 类型和对象名称。完成时通过 ID 拿回数据，生成对应 Actor，再为其动作组件加入配置的动作。把请求的 ID 与加载完成的 ID 同时记下，就能判断偏差发生在抽样还是资源解析。[主资产标识的类型与名称](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9) [加载完成后生成并授予动作](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162)

下面直接枚举随机索引的全部可能值，不用启动游戏就能检查分布。假设有四行怪物，且索引范围中的各值机会均等。

```python
from collections import Counter

def row_weights(location_count):
    return Counter(index % 4 for index in range(location_count))

assert row_weights(1) == {0: 1}  # 其余三行没有被选中的机会
assert row_weights(5) == {0: 2, 1: 1, 2: 1, 3: 1}
```

## 做一张四列计数表

记录候选位置数、怪物行数、选中行、最终生成类。把候选点固定为一个，重复抽样；随后只调整抽取怪物时的随机上界，再比较分布。这个数值实验还可以离线完成。设计若真的需要加权，权重应来自敌人配置，被地点的数量偶然影响会增加调平衡的难度。

## 对读位置

课程字幕定位到Lecture 27 第 01 节 10:25 的怪物配置、第 03 节 12:36 的位置和异步加载回调。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
