---
title: "《Bubble Castle》松键就发射，换方向的一瞬间怎么办？"
subtitle: "对读 Godot 发射器与泡泡脚本，拆开蓄气、转向和起跳高度之间的关系。"
kind: "Jam 作品分析"
group: "Global Game Jam · 蒙特利尔 Concordia 站"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Jéré","Julien","Christophe","Charlo","Marie-Catherine"]
keywords: "Godot 平台跳跃 输入缓冲 蓄力 方向键 泡泡 蒙特利尔"
status: "作者源码与站点评分对读"
sources: [{"label":"项目与操作","url":"https://dimble.itch.io/ggj-2025"},{"label":"Concordia 本站评分页","url":"https://itch.io/jam/cgd-ggj-25/results"},{"label":"Godot 发射器","url":"https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd"},{"label":"Godot 泡泡","url":"https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd"}]
---

想象这样一个操作片段：你正用 WASD 控制角色移动，右手按住方向键给泡泡蓄力，准备在空中调整出射角度。但在键盘上，两根手指几乎不可能在同一毫秒内完成交替。如果系统只要检测到某个方向键抬起就立刻触发发射，玩家本意只是把瞄准方向从向左抬高到向上，半成形的泡泡却已经脱手飞出。要理解《Bubble Castle》的发射器代码如何处理这种输入歧义，得先看清泡泡尺寸与跳跃高度之间的数值关系。

<span id="一次蓄力买到多高的跳板" aria-hidden="true"></span>

## 蓄力尺寸、破裂风险与起跳下限

在《Bubble Castle》的操控设计中，玩家使用 WASD 移动，同时按住方向键来瞄准并为泡泡蓄力。 [作者操作说明](https://dimble.itch.io/ggj-2025)发射器会根据按键持续时间，在起始尺寸与最大尺寸之间进行插值计算；当泡泡蓄满时精灵图会闪烁提示，玩家必须在它于手中破裂之前松开按键将其射出。 [发射器实现](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

不过，持续蓄力并非在所有情况下都有回报。公开的泡泡脚本显示，决定弹跳力度的 `jump_force` 属性取“基础弹力乘以尺寸向量长度”与 `400` 两者中的较大值。 [泡泡源码](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd)这意味着哪怕是很小的泡泡，也能提供一段保底的起跳下限。

* **无差别的低矮地形**：如果场景中相邻两处台阶的高度都低于这个保底起跳下限，玩家就没有理由冒着泡泡破裂的风险继续长按蓄力。
* **体现尺寸价值的条件**：只有当关卡中出现更高的平台、需要改变行进方向，或者落点空间受限时，花时间蓄出更大的泡泡才可能具备实际意义。

上述分析基于公开脚本中的属性计算逻辑，而具体导出参数在不同场景中仍可能被单独配置。

<span id="从左改为向上时其实松过一次手" aria-hidden="true"></span>

## 换向瞬间的输入歧义与原型验证

回到最初的换键瞬间，发射器代码其实已经对“松键即发射”可能带来的误触发做了区分设计。脚本内部同时包含两条路径：一条用于响应快速点按的即时释放分支，另一条则是带有短暂推迟的延迟释放分支。当玩家在延迟窗口内按下新的方向键时，系统会取消尚未执行的延迟释放，从而避免在手指交替的间隙把泡泡提前射出去。

从代码结构可以看出，开发者已经意识到了按键释放时存在意图歧义；至于在具体硬件设备上，系统能否稳定命中预期的逻辑分支，则必须结合真实输入时间戳与物理帧进行检验。 [释放输入的实现及注释](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

如果开发者希望在自己的原型中验证同类机制，单纯测试“按住单键再松手”很难暴露换向时的误触问题，可以按以下步骤排查：

1. **录制多类输入样本**：在测试阶段预先录下快速点按、缓慢换指以及两键重叠按下的完整输入序列。
2. **重放并标记发射帧**：使用同一组录制数据进行重放，逐次标出泡泡真正脱离发射器的时间点，再据此判断是否需要微调缓冲窗口。

在 Concordia 站的 itch.io 局部评分中，《Bubble Castle》共获得五份评分，取得创新项第一与综合第二的成绩。 [站点评分](https://itch.io/jam/cgd-ggj-25/results)本文所有分析均基于作者说明、公开源码以及站点评分记录，并未实际游玩本作。
