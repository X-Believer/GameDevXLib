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

战棋里，治疗圈的半径写着“两格”。队友站在右两格、上一格的位置，圆弧擦到了他的地板，施放后却没有回血。是预览画错、目标选择出错，还是双方对“两格”有不同理解？可以先冻结这一帧，分别问两句话：队友的格心在圆里吗？他占据的方格和圆有接触吗？[在 5×5 棋盘上切换这两条规则](/labs/grid-circle/)

本文读完 Amit Patel 的 *Circle drawing on a grid*，从整张地图的距离筛选、包围盒和逐行填充，读到轮廓、圆心位置与扇形。下面的治疗术和两种结算规则是本站的练习。格心法取自作者，格面法另用球与轴对齐盒的最近点判定推导到二维。[Patel 的交互原文](https://www.redblobgames.com/grids/circle-drawing/) · [最近点实现](https://github.com/microsoft/DirectXMath/blob/df93130cf34b844ade7edd47998ed57884369176/Inc/DirectXCollision.inl#L1311-L1346)

## 先判两个边格

设格宽为 1，施法者在原点，闭圆半径为 2，碰到边界也算。对格心 A = (2, 1)，距离平方是 5，超过半径平方 4，它的格心在圆外。若改问整个格面，离原点最近的位置在 (1.5, 0.5)，距离平方只有 2.5。A 可以被这条规则选中。另一格 B = (2, 2) 的最近点是 (1.5, 1.5)，距离平方为 4.5，两种结算都选不到它。把两个人同时摆上去，比看一整圈高亮更容易看出规则究竟变在哪里。

从最高的一行向下数，格心法的五行依次覆盖 1、3、5、3、1 格。改成只要格面接触就算，五行变为 3、5、5、5、3 格。增加的八格各自是 A 经过旋转或镜像的位置。两种情况下，玩家画面上的连续圆完全相同。提交技能前让目标脚下的格子亮起来，玩家就能预见自己采用的结算口径。[互动棋盘](/labs/grid-circle/)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/circle-footprint-zh.svg" width="720" height="464" loading="lazy" decoding="async" alt="左图按格心筛选，得到 13 格。右图按格面与圆相交筛选，得到 21 格。边格 A 只有右图计入。">
  <figcaption>本站原创示意 · 左图按格心筛选，得到 13 格。右图按格面与圆相交筛选，得到 21 格。边格 A 只有右图计入。</figcaption>
</figure>

## 把地图裁小，保留同一道题

对 128×128 张方格中心逐一求距离，要访问 16,384 格。若圆心在 (64, 64)，半径为 2，先从两个坐标的 62 到 66 构造候选框，就只剩 25 个中心需要测试。每格比较距离平方，输出的仍是同样的 13 个中心。Patel 还演示了按行用勾股关系计算最左、最右中心的做法。候选测试次数减少了，开平方、取整和写出格子仍然有成本。没有在目标机器上计时，仅凭少几次循环无法给出帧时间收益。[包围盒与裁剪](https://www.redblobgames.com/grids/circle-drawing/#bounding-box) · [逐行填充](https://www.redblobgames.com/grids/circle-drawing/#bounding-circle)

候选框同样需要服从判定口径。格面模式下，中心可以比圆半径再远半个格宽，范围枚举仍有机会接触边缘。例如半径改为 2.5 时，中心 (3, 0) 正好在三格外，格子的左边缘在 2.5，刚好相切。若先用格心规则把它删掉，后面的精确相交公式再正确也救不回来。地图边界可以在这一步一同裁掉。

## 一段可运行的复算

下面用一个足够容纳边缘的 9×9 棋盘枚举。对尺寸固定的单位方格，某一轴的最近距离等于中心差的绝对值减去半宽，再把负数钳到零。位于格子投影之内的轴贡献为零。这个写法也能接收落在四格交点的施法位置。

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

最后一行输入只移动了圆心。以格面相交判定时覆盖格数从 21 变成 24。若移动瞄准星时让预览跟着鼠标连续移动，释放时却把圆心吸附到格心，点击前与点击后的技能完全可能选到不同的人。可用同一个落点计算函数同时服务预览和结算，并用以上三个坐标组测它。

## 把边界画给玩家，再问一次能治疗谁

Patel 展示了一个容易误用的画法：每行只点亮最左和最右两格，靠近顶部和底部会留下缺口。八向对称能补出轮廓，轴上与对角线上又会产生重复坐标。美术可以反复给同一像素着色，玩法逻辑若对每个坐标加一次血，就该先去重。另一节展示了半格半径与移动圆心如何改变外观，扇形章节则明确区分检查中心方向和额外检查角点。这些选择都能改变读图习惯。[轮廓与重复坐标](https://www.redblobgames.com/grids/circle-drawing/#outline) · [圆心与半格](https://www.redblobgames.com/grids/circle-drawing/#aesthetics) · [扇形的角度测试](https://www.redblobgames.com/grids/circle-drawing/#sector)

可以在 UE 白盒里只放施法者和 A、B 两个队友。第一次只展示圆弧，让新玩家预测谁会回血并说出理由。第二次展示实际会结算的格面，换一组旋转后的目标再问。记录每次预测与最终目标集合的差别。这样既能测出程序是否遵循已选规则，也能观察玩家是否读懂了预览。这里的数值来自离散几何复算，白盒练习留给读者在自己的游戏中验证。
