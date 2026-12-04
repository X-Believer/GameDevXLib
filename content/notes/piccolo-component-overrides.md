---
title: "为什么改了公共模板，这个实例仍保留自己的组件？"
subtitle: "用实例组件覆盖定义组件的装配过程，解释 Piccolo 如何从一份公共定义产生不同对象。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo GObject 组件组合 实例覆盖 模板 类型"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 3 讲 · PDF 第 14–18 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=14"},{"label":"学习仓库 · 类型匹配与组件装配","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L52-L101"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

关卡里摆了两台同型号设备。美术要给靠门的一台换外壳，但仍想让它像另一台一样移动。可以给这台设备单独配一个网格组件，继续让两台共用移动配置。第 3 讲谈的是用组件组合塑造对象，Piccolo 还要在加载时决定实例和公共定义里的同类组件哪份生效。 [GAMES104 第 3 讲 · PDF 第 14–18 页](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=14)

## 看哪一份组件先进入对象

GObject::load 先放入实例自己的组件，并让它们完成 postLoadResource；随后加载公共定义，逐个检查其中的组件类型。如果对象已经有同名类型，便跳过定义中的这一项，否则将定义组件加入。于是实例的网格组件可以覆盖公共网格，同时沿用公共定义中的移动组件。优先级来自实际加载顺序和类型查找。[学习仓库 · 类型匹配与组件装配](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L52-L101)

## “覆盖组件”和“覆盖字段”有什么区别？

假设公共网格组件含有模型与材质，而实例只想改材质。这里的查重依据是组件类型，跳过的是整个定义组件。读这段流程不能推断它会逐字段把公共模型补进实例。建议用独特的模型与材质组合检查最终装配结果，再决定编辑器应当保存一份完整覆盖，还是为设计师提供单独的字段补丁。

这个实现也给重复类型提出了问题：如果产品需要同一类型的两个独立插槽，仅靠类型名不足以表达“覆盖左边、保留右边”。这时应先给插槽明确身份，再决定如何迁移已有对象定义。
