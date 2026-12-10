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

你在怪物配置表里新添了三类敌人，运行测试时刷出来的却仿佛永远只有老面孔。遇到这种情况，先别急着怀疑资产损坏或重新导入资源。生成逻辑是分两步走的：系统先从表里挑出要刷哪一类，然后再去发起资源加载；如果后新增的几行在抽样阶段根本没有机会被选中，后面的异步加载管线再怎么可靠也无从发挥。

<span id="找出随机数真正来自哪个集合" aria-hidden="true"></span>

## 抽样边界错绑到了 EQS 候选位置数

在 Shuyang Xing 的个人学习提交 `be43c84` 中，生成器确实读取了怪物数据表的全部行，但计算随机索引时却拿了 EQS 查询返回的位置总数作为随机上限，然后再用这个索引对怪物行数取模。更反直觉的是，代码在确定最终生成坐标时始终只取第一个候选位置，并没有消耗那个随机索引。

这种写法把空间查询的结果数量意外耦合进了敌人种类的概率分布里。假设当前怪物表里有四行配置，而 EQS 仅返回了一个有效坐标，那么生成出来的随机索引必然是 0，对四取模后也只能命中第 0 行，其余三行完全丧失了出场机会。哪怕场景开阔、EQS 返回了五个候选位置，在索引均匀分布的前提下，0 到 4 对四取模的结果依然是 2、1、1、1 次机会，首行仍然比另外三行多出整整一倍的权重。此外，现有代码仅校验了位置列表非空；如果怪物表本身存在但里面没有任何数据行，还需要补充单独的零行保护，避免后续取模触发除零异常。[按位置数选择怪物表项](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L117-L137)

在选中怪物行之后，逻辑会携带包含 `Monsters` 类型与对象名的 `FPrimaryAssetId` 以及生成位置，向资产管理器发起异步加载；待加载完成回调触发时，再通过传入的 ID 解析数据资产、生成对应 `Actor`，并将配置的动作赋予其动作组件。需要注意的是，回调中接收的 ID 实际上是沿请求委托绑定一路透传的，因此单凭请求与回调两端的 ID 一致，既不能证明资源加载真正成功，也不足以直接区分故障环节。更稳妥的排查方式是在链路各阶段埋点：同步记录 EQS 候选位置数、实际选中行索引与请求的 `FPrimaryAssetId`，并在回调侧明确核查委托是否顺利触发、数据资产是否成功解析以及最终实例化的 `Actor` 类是否符合预期，从而逐层隔离问题。 [主资产标识的类型与名称](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMonsterData.cpp#L6-L9) · [加载完成后生成并授予动作](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L143-L162)

不用启动游戏，我们也可以直接按均匀分布假设枚举所有可能的随机索引，算清四行怪物在不同位置数量下的真实命中分布：

```python
from collections import Counter

def row_weights(location_count):
    return Counter(index % 4 for index in range(location_count))

assert row_weights(1) == {0: 1}  # 其余三行没有被选中的机会
assert row_weights(5) == {0: 2, 1: 1, 2: 1, 3: 1}
```

<span id="做一张四列计数表" aria-hidden="true"></span>

## 用四列计数实验隔离抽样与加载

在动手修改资产加载逻辑或重构权重系统之前，可以用一张简单的四列计数表来验证抽样分布，每次只记录四个字段：**候选位置数**、**怪物行数**、**选中行**以及**最终生成类**。

为了在脱离耦合的前提下验证抽样偏差，可以设计一组对照计数实验：保持四行怪物表不变并将 EQS 候选位置固定为 1 个进行重复抽样，随后仅将选怪物的随机索引范围修改为表行的合法区间再作对比。由于 FMath::RandRange 的整数上界是包含在内的，实现时必须在确保行数大于 0 的前置检查后将范围严格限制在 0 至 NumRows - 1，切忌将上界直接设为 NumRows 导致越界。该对比只需离线枚举随机序列即可观察分布变化，能够直观印证解耦后的抽样均匀性；若后续需要引入不同敌人的生成权重，也应当将其作为敌人配置表中的显式字段进行独立计算，而不是让当前地形生成的候选点数量去偶然左右刷新概率。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间点与源码对照位置

若要结合原课程复习这一块的完整链路，可以定位到 Lecture 27 的两个具体节点：第 01 节 `10:25` 处讲解了怪物配置表的结构与读取，第 03 节 `12:36` 处演示了坐标获取与异步加载回调的衔接。本文分析的取模实现细节则对应 Shuyang Xing 个人学习仓库中的提交 `be43c84`（非 Tom Looman 原版教学代码或已验证的运行实测）。
