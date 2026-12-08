---
title: "地图明明有三个补给候选点，为什么可能只摆出一个？"
subtitle: "用最小间距与随机访问顺序，复算一段贪心放置算法的结果。"
kind: "课程对读"
group: "ActionRoguelike · 空间布局"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "EQS 补给点 贪心 最小间距 随机抽样 关卡布置"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"无放回抽样与最小距离","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214"},{"label":"尝试生成与占用位置","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在关卡布置中，明明为走廊准备了三个补给候选点，目标也只设定了生成两份补给，但在实际测试时，系统却可能只生成了一份。当中间的候选点被优先抽中且接纳，而两侧点位与它各自相距 6 个单位时，在最小间距要求为 10 的规则下，两侧点位都会因为距离不足而被淘汰。如果我们用同一组坐标重新推演一次，把首个抽取目标换到走廊的一端，就能看清另一端是如何重新满足条件并变为可用的。

<span id="为什么先抽哪里会改变结局" aria-hidden="true"></span>

## 为什么首次抽样会改变最终数量？

在具体的补给生成回调逻辑中，程序每次会从候选点数组中随机抽取一个位置，并立即将其从待选列表中移除。随后，系统会检查该点与所有已接纳位置之间的距离：只要存在任何一处距离小于规定的最小间距，该候选点就会被放弃；如果距离恰好等于阈值，则允许通过。这个抽取和判定循环会一直持续，直到待选数组耗尽，或者已接纳的数量达到预设目标为止。需要注意的是，上述逻辑描述的是补给完成函数自身在固定提交中的处理流程，至于触发该函数的具体查询是哪一条，则需要结合实际的完成委托另行查证。[无放回抽样与最小距离](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214)

我们可以通过一个简化的直线坐标模型来观察这种顺序依赖。假设一条直线上分布着 0、6 和 12 三个候选位置，系统要求放置 2 个补给，且任意两个补给的最小间隔为 10。如果程序在第一轮随机抽中了中间的 6，那么接下来无论抽到 0 还是 12，它们与 6 的距离都只有 6，均因不满足最小间隔 10 而被拒绝，最终场上只能留下 1 个补给。反之，如果程序先抽中了端点的 0，中间的 6 依然会因为距离过近被淘汰，但另一端的 12 与 0 相距 12，大于等于 10 的阈值，因此可以顺利通过检查，最终凑齐 2 个补给。由此可见，即便地图几何结构、候选点池以及所有单点的初始评分完全一致，仅仅是更换随机种子导致抽取顺序发生变化，就有可能改变最终生成的补给数量。

为了排除随机性干扰并单独验证位置间距约束，下面的独立 Python 算例固定了候选点的访问顺序：

```python
def place(order):
    chosen = []
    for point in order:
        if all(abs(point - other) >= 10 for other in chosen):
            chosen.append(point)  # 只占据通过间距检查的位置
        if len(chosen) == 2:
            break
    return chosen

assert place([6, 0, 12]) == [6]
assert place([0, 6, 12]) == [0, 12]
```

在对应的图示说明中，叉号标记了与首个接纳点距离不足 10 的候选位置。需要注意，图中的接纳结果仅仅反映了选址阶段的距离约束判定。

![首选位置 6 会拒绝两端。首选位置 0 仍可接纳位置 12。](/labs/archive-figures/rogue-powerup-spacing-zh.svg)

<span id="区分通过选址与实际创建成功" aria-hidden="true"></span>

## 把选址通过与实际创建成功分开统计

在选址逻辑判定某个位置通过之后，代码会接着选择一个补给类并调用 `SpawnActor` 尝试生成实体，随后便直接记录该位置并增加计数，中间并没有核对 `SpawnActor` 返回的 Actor 指针是否有效。为了在排查问题时获得更清晰的诊断依据，调试报告最好将候选点总数、因间距不足被拒绝的数量以及最终生成成功的实体数量分开统计。

此外，如果关卡设计对补给数量有严格的硬性要求，原型或改进方案可以考虑在选址阶段尝试多种候选点排列顺序，从中保留可行数量最多的那一组解；如果所有尝试均无法凑齐目标数量，则可以将具体的缺口信息反馈给关卡作者，以便调整点位布局。[尝试生成与占用位置](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223)

<span id="对读位置" aria-hidden="true"></span>

## 课程时间定位与源码参考

如果你希望对照原始教学内容与代码实现进行复查，可以参考课程 Lecture 18 第 01 节，其中 07:41 处讲解了候选坐标的获取，09:16 处展示了位置间距的检查逻辑。相关的源码实现对应 Shuyang Xing 个人学习提交 `be43c84` 中的代码状态。
