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

关卡想放两份补给，走廊里也有三个候选点，可测试时只生成了一份。如果先接受了中间那个点，左右各离它 6 个单位，在最小间距 10的规则下，两处都得放弃。下面用同一组位置再走一遍，看看首抽换到走廊一端时，哪一处会重新变成可用。

## 为什么先抽哪里会改变结局？

每次随机抽一个候选位置，立即从待选数组中移除。若与任何已用位置的距离小于规定间距，就放弃；恰好等于阈值可以接受。候选耗尽或计数达到目标时停止。在固定提交里，这一段是补给完成函数自身的行为，调用它的是哪条查询需结合实际的完成委托另查。[无放回抽样与最小距离](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L187-L214)

取一条直线上的 0、6、12，设置最小间隔为 10，想放两个补给。先选 6 时，左右两个点都因距离只有 6 而被拒绝，只剩一个。先选 0 则仍能接受 12。换种子有可能改变数量，即使地图、候选池和所有单点分数都完全一致。

下面的独立 Python 算例固定访问顺序，便于复查抽样的影响。它仅模拟位置约束。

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

![首选位置 6 会拒绝两端。首选位置 0 仍可接纳位置 12。](/labs/archive-figures/rogue-powerup-spacing-zh.svg)

*本站算例图。叉号表示与首选点的距离不足 10。图中的接纳结果只反映选址约束。*

## 区分通过选址与实际创建成功

位置通过后，代码选择一个补给类并尝试 SpawnActor，随后直接记录位置、增加计数，没有核对返回的 Actor。调试报告最好分别统计候选数、因间距拒绝数、生成成功数。若设计要求严格数量，可以先尝试几种候选排列、保存最好的可行解，并把不足部分反馈给关卡作者。[尝试生成与占用位置](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L216-L223)

## 对读位置

课程字幕定位到Lecture 18 第 01 节 07:41 的候选坐标、09:16 的位置间距检查。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
