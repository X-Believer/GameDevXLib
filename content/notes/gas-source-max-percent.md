---
title: "换上加生命上限的装备，这个样例会送你多少当前生命？"
subtitle: "从 PreAttributeChange 的分派走到增量修改，算清保比例规则。"
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine","gas","source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 AdjustAttributeForMaxChange 最大生命 比例 属性修正"
status: "固定版本源码走读与控制流推演"
sources: [{"label":"上限变动时的分派","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20-L43"},{"label":"当前值的增量计算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L244-L257"}]
---

## 先确定玩法要保留哪个量

最大生命从 100 提到 150，当前生命为 40。维持绝对值会得到 40，补齐新增容量会得到 90，按原有百分比则得到 60。三种都能做出合理玩法。GASDocumentation 的实现选择第三种，并让体力和法力上限走相同的辅助函数。

## 注意代码要的是增量

样例从旧上限与当前值算出新目标，再减去原当前值，通过加法修改属性。以下是对应逻辑的教学展开，旧上限为正。

```cpp
const float target = current * newMax / oldMax; // 40 × 150 / 100 = 60
const float delta = target - current;          // 交给加法修改的是 20
```

弄反目标和增量时，血条照样会变化，但 40 加 60 会变成 100。函数还对近似相等的上限和失效的能力组件做了判断。旧上限不为正时采取另一条分支，直接把新上限当增量；若要据此判断初始化后是否回满，还得核对当时的当前值。

## 用卸下装备的反向变化验算

让角色从 60/150 卸掉装备，重新回到上限 100，此时目标应是 40，增量为 -20。再测一次当前生命已经为零、旧上限为零、以及完全相同的上限。前两种零的意义不同，最后一种应跳过变更。上述数值是公式推演；叠加临时效果时的聚合与实际复制顺序，仍适合用本项目开两端观察。
