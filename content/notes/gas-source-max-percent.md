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

<span id="先确定玩法要保留哪个量" aria-hidden="true"></span>

## 先明确设计目标：上限变了，当前值该保留什么？

设想角色当前生命值为 40，原本的最大生命值为 100。此时为角色穿上一件装备，将最大生命值提升至 150，当前生命值具体会跳到多少，取决于数值策划选择维持哪一项指标：

*   **保留绝对值**：当前生命维持 40 不变，血条比例随之被压低。
*   **补齐新增容量**：在原当前值基础上加上多出来的 50 点上限，当前生命变成 90。
*   **按原有百分比等比缩放**：由于 40 占 100 的 40%，上限涨到 150 后按同样比例换算，当前生命会变为 60。

这三种处理规则各自都能支撑合理的玩法体验。在 GASDocumentation 的实现中，样例采用了第三种按百分比缩放的方案，并且让最大体力与最大法力在发生上限变动时，统一复用同一个辅助函数来计算。

<span id="注意代码要的是增量" aria-hidden="true"></span>

## 注意接口语义：加法修改器吃进去的是增量

确定按比例算出目标值之后，代码层面的下一步很容易踩坑。当旧的最大生命值为正数时，样例先根据当前生命值、旧上限和新上限求出调整后的目标值，随后必须减去原先的当前值，把两者的差值作为增量交给加法属性修改器去执行。

```cpp
const float target = current * newMax / oldMax; // 40 × 150 / 100 = 60
const float delta = target - current;          // 交给加法修改的是 20
```

如果开发者在传参时把算出来的目标值和增量弄反，直接把 60 喂给加法修改器，运行时血条照样会往前涨，但实际结果会变成 40 加上 60 等于 100，让角色白白多拿了 40 点生命。

在具体执行上述分支前，该辅助函数还会先检查新旧上限是否近似相等，以及能力系统组件是否已经失效。而当旧的最大生命值不为正数时，代码会走另一条分支，直接将新的最大生命值当作增量传入；如果开发者想依据这条分支判断角色在初始化后是否会自动回满血，还需要进一步核对那一刻角色当前的生命值究竟是多少。

<span id="用卸下装备的反向变化验算" aria-hidden="true"></span>

## 用卸下装备与边界输入验算逻辑

把装备脱下来做一次反向测试，就能直观验证缩放公式是否自洽。当角色处于 60/150 的状态并卸掉这件加血上限的装备时，最大生命值退回 100，按公式算出的新目标值应当回到 40，对应的修改增量则为 -20。

除了常规的穿脱往返，还可以接着测试三种边界条件：当前生命值已经归零、旧的最大生命值为零，以及新旧两个上限完全相等。前两种涉及零的情况在业务语义上并不相同，不能混为一谈；最后一种上限未发生实质变化的情况，程序则应当直接跳过这次调整。

以上推导出的具体数字均来自数学公式的直接演算。如果项目里还叠加了临时效果，想要看清属性聚合时的真实计算过程以及网络同步时的实际复制顺序，依然适合直接运行本项目，同时在服务端与客户端两端进行观察。
