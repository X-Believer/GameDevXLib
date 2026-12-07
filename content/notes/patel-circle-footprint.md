---
title: "同一个治疗圈，为什么能覆盖 13 格，也能覆盖 21 格？"
subtitle: "读 Amit Patel 的方格圆算法，用一块 5×5 棋盘验证格心、格面和角色脚下的预览是否说的是同一件事。"
kind: "文章精读"
group: "Red Blob Games"
categories: ["design", "engine", "authors"]
sourceAuthors: ["Amit Patel"]
keywords: ["圆形范围", "方格地图", "战棋", "技能预览", "AOE", "圆与矩形相交", "包围盒", "范围判定", "Red Blob Games"]
status: "原文精读"
related: ["patel-pathfinding-astar", "gdc-2015-foddy-physics"]
sources:
  - label: "Amit Patel · Circle drawing on a grid 全文与交互示例"
    url: "https://www.redblobgames.com/grids/circle-drawing/"
  - label: "Microsoft DirectXMath · 球与轴对齐盒的最近点判定"
    url: "https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346"
---

战棋对局里，治疗术的说明写着“半径两格”。一名队友站在施法者右两格、上一格的位置，地上圆形预览的弧线明明擦过了他脚下的地板，技能释放后却没有触发回血。遇到这种情况，先不必急着判断是预览画错还是目标选择出 bug，可以把画面冻结在这一帧，分别问两个问题：队友所在方格的中心点在圆内吗？他占据的整块方格与圆有接触吗？[在 5×5 棋盘上切换这两条规则](/labs/grid-circle/)

在阅读 Amit Patel 的《Circle drawing on a grid》时，我们顺着整张地图的距离筛选、包围盒裁剪、逐行填充，一直看到了轮廓绘制、圆心偏移与扇形判定。下面围绕这个治疗术建立的两种结算规则，是本站据此整理的练习：格心判定直接沿用原文思路，格面判定则把三维空间中球体与轴对齐包围盒（AABB）的最近点测试推导到了二维网格上。[Patel 的交互原文](https://www.redblobgames.com/grids/circle-drawing/) · [最近点实现](https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346)

<span id="先判两个边格" aria-hidden="true"></span>
## 先用两个边缘格拆解判定口径

假设单格宽度为 1，施法者位于原点 `(0, 0)`，治疗圈是半径为 2 的闭圆，即圆周刚好碰到也算命中。先看队友所在的边缘格 `A = (2, 1)`：它的格心到原点的距离平方为 `2^2 + 1^2 = 5`，大于半径平方 `4`，因此格心落在圆外。但如果把判定对象从单个点扩大到整块格面，格子 `A` 距离原点最近的点在角落 `(1.5, 0.5)`，距离平方只有 `1.5^2 + 0.5^2 = 2.5`，小于 `4`，在格面相交规则下就可以被选中。再看更靠外的另一格 `B = (2, 2)`，它距离原点最近的角点在 `(1.5, 1.5)`，距离平方为 `4.5`，无论按格心还是格面结算都不会命中。把两名队友同时摆在棋盘边缘观察，比盯着一整圈高亮更容易看清规则差异究竟发生在哪里。

如果把两种规则下的命中范围逐行摊开，从最上方一行向下数，格心法的五行依次覆盖 `1、3、5、3、1` 格，合计 13 格；一旦放宽为只要格面与圆接触就算命中，五行就会变成 `3、5、5、5、3` 格，合计 21 格。多出来的 8 个格子，正好是格 `A` 经过旋转与镜像对称后的全部位置。值得注意的是，两种规则下玩家在地面上看到的连续圆形轮廓完全一致。如果在玩家正式提交技能前，顺手把实际会受影响的脚底方格点亮，玩家就能在出手前看清游戏采用的是哪套结算口径。[互动棋盘](/labs/grid-circle/)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/circle-footprint-zh.svg" width="720" height="464" loading="lazy" decoding="async" alt="左图按格心筛选，得到 13 格。右图按格面与圆相交筛选，得到 21 格。边格 A 只有右图计入。">
  <figcaption>本站原创示意 · 左图按格心筛选，得到 13 格。右图按格面与圆相交筛选，得到 21 格。边格 A 只有右图计入。</figcaption>
</figure>

<span id="把地图裁小保留同一道题" aria-hidden="true"></span>
## 缩小候选框时，别提前删掉边缘格

在一张 `128×128` 的地图上逐格计算中心到圆心的距离，一共需要访问 16,384 个方格。如果圆心位于 `(64, 64)` 且半径为 2，先在两个坐标轴上各取 `62` 到 `66` 构造包围盒，候选范围立刻缩小到 25 个方格。随后对盒内每格比较距离平方，筛出的仍然是同样的 13 个格心。Amit Patel 还演示过利用勾股定理按行直接算出最左与最右有效中心的写法。虽然候选测试次数大幅下降，但开平方、取整以及写入结果集合依然存在开销；在没有针对目标硬件实际测量的情况下，单凭循环次数减少无法直接换算出具体的帧时间收益。[包围盒与裁剪](https://www.redblobgames.com/grids/circle-drawing/#bounding-box) · [逐行填充](https://www.redblobgames.com/grids/circle-drawing/#bounding-circle)

构建候选包围盒时，同样必须服从最终选用的判定口径。在格面相交模式下，方格中心允许比圆半径再向外多出半个格宽，方格边缘仍有机会与圆周接触。以半径 `2.5` 为例，中心在 `(3, 0)` 的方格位于三格外，但它的左边界在 `2.5` 处，恰好与圆周相切。如果第一步就按格心规则把 `(3, 0)` 排除在候选框之外，后续无论采用多精确的相交公式都无法把它找回来。至于越出地图边界的坐标，则可以在构造候选框时一并裁掉。

<span id="一段可运行的复算" aria-hidden="true"></span>
## 一段可直接验证的 Python 复算

为了把两种口径放进同一套逻辑里对照，下面在一个足以容纳边缘的 `9×9` 网格上做枚举。对于尺寸固定的单位方格，圆心到方格在单一坐标轴上的最近距离，等于两者中心坐标差的绝对值减去半个格宽，再将负数结果钳制到 `0`；当圆心投影落在方格的该轴区间内时，这一轴的距离贡献就是 `0`。这种写法不仅统一了两种判定，也能直接处理圆心落在四格交点上的情况。

```python
def covered_tiles(origin, radius, *, touch):
    if radius < 0:
        raise ValueError("radius must be non-negative")
    ox, oy = origin
    # 格心是一个点。格面沿两个坐标轴各自伸出半格。
    half_width = 0.5 if touch else 0.0
    cells = set()
    for y in range(-4, 5):
        for x in range(-4, 5):
            dx = max(abs(x - ox) - half_width, 0.0)
            dy = max(abs(y - oy) - half_width, 0.0)
            if dx * dx + dy * dy <= radius * radius:
                cells.add((x, y))
    return cells


for origin, radius, expected in [
    ((0, 0), 2, (13, 21)),
    ((0, 0), 2.5, (21, 29)),
    ((0.5, 0.5), 2, (12, 24)),
]:
    actual = tuple(len(covered_tiles(origin, radius, touch=t)) for t in (False, True))
    assert actual == expected, (origin, radius, actual)
```

观察断言列表中的最后一组输入：测试只把圆心从 `(0, 0)` 移动到了 `(0.5, 0.5)`，格面相交模式下的覆盖总数就从 21 格变成了 24 格。在具体实现中，如果玩家移动瞄准准星时预览圆圈跟着鼠标连续平滑移动，松开按键释放技能时却把圆心吸附到最近方格的中心，那么点击前后完全可能选到不同的队友。工程上应当让预览和最终结算共用同一个落点计算函数，并用上述三组坐标做回归测试。

<span id="把边界画给玩家再问一次能治疗谁" aria-hidden="true"></span>
## 把结算边界画清楚，再检验玩家是否看懂

在视觉表现上，Amit Patel 指出过一种容易被误用的轮廓画法：如果每行只点亮最左和最右两个格子，在靠近圆的顶部和底部时横向跨度变大，轮廓就会出现明显缺口。改用八向对称生成圆周可以补齐缺口，但落在坐标轴和对角线上的格点会被重复计算。像素着色阶段重复绘制同一个格子通常没有副作用，但如果玩法逻辑拿到坐标列表后逐项执行加血，就必须先做去重处理。此外，文中另一部分展示了半格半径与圆心偏移如何改变网格外观，扇形章节则明确区分了仅检查格心方向与额外检查方格角点的差异，这些细节都会直接影响玩家对范围图形的直觉判断。[轮廓与重复坐标](https://www.redblobgames.com/grids/circle-drawing/#outline) · [圆心与半格](https://www.redblobgames.com/grids/circle-drawing/#aesthetics) · [扇形的角度测试](https://www.redblobgames.com/grids/circle-drawing/#sector)

如果希望在项目里做一次快速验证，可以在 Unreal Engine（UE）白盒场景中只放置施法者以及 `A`、`B` 两名队友。第一轮测试只显示地面圆弧，让新玩家预测谁能吃到治疗并说明原因；第二轮测试同时亮出实际参与结算的格面，再换一组旋转角度后的站位重新提问，记录每次预测与最终命中集合的偏差。这套对照既能检查程序逻辑是否严格遵守了选定规则，也能观察玩家是否真正读懂了范围预览。文中的具体格数结论来自上述离散几何复算，白盒测试方案则留待开发者在各自的项目中实际验证。
