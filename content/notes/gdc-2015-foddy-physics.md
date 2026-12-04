---
title: "纸箱像泡沫，长杆却恰好够弯：怎样诊断物理手感？"
subtitle: "跟着 QWOP 的作者 Bennett Foddy 拆分“飘”的成因，再用 UE 5.3.2 对同一面薄墙做三次重叠查询和一次球体扫掠。"
year: "2015"
kind: "GDC 精读"
group: "GDC 2015"
categories: ["gdc","design","engine"]
speakers: ["Bennett Foddy"]
keywords: ["QWOP","Super Pole Riders","游戏手感","碰撞检测","物理求解","质量比","隧穿","固定步长","sweep","球体扫掠","碰撞约束","游戏物理","MIDI"]
status: "全场转录精读"
sources:
  - label: "GDC · Designing with Physics · 官方录像"
    url: "https://www.youtube.com/watch?v=NwPIoVW65pE"
  - label: "GDC Vault · 2015 独立游戏峰会场次"
    url: "https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the"
  - label: "Bennett Foddy · 录像与作者速查表"
    url: "https://foddy.net/blog/2017/01/physics-tips-for-game-developers/"
  - label: "对应本场录像的完整英语机器转录"
    url: "https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE"
  - label: "Epic · UE 5.3 球体扫掠与重叠查询"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3"
related: ["fiedler-fixed-timestep","gdc-2015","gdc-2014-camera-mistakes"]
---

玩家给了四个字的反馈：“感觉很飘。”角色落地慢，木箱被轻轻碰一下就横飞，或者脚明明着地却仍在滑，这三种现象都可能换来同一句评价。Bennett Foddy 拿自己的《QWOP》举例：低重力、滑脚和松软的关节会同时出现在一个角色身上。如果改一个重力数值就去请求下一轮反馈，你甚至很难知道玩家在说哪一种。[01:17，拆解“飘”的不同观感](https://www.youtube.com/watch?v=NwPIoVW65pE&t=77s) · [02:10，讲者检讨 QWOP](https://www.youtube.com/watch?v=NwPIoVW65pE&t=130s)

**阅读材料。** 本文通读了官方录像对应的 527 条英语机器字幕，从开场到 23:58 的致谢。可读文本到此结束。讲者另行发布的速查表现存版本标注为 2018 年秋季课程材料，便于回查术语；文末 UE 实验是本站在 5.3.2 上做的独立验证。[GDC 官方场次](https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the) · [完整字幕](https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE) · [作者的阅读入口](https://foddy.net/blog/2017/01/physics-tips-for-game-developers/)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/foddy-gdc-2018.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Bennett Foddy 在 2018 年 GDC 会场">
  <figcaption>Bennett Foddy 在 2018 年 GDC 的讲者照片。本文分析的是他在 2015 年的另一场演讲。<br>Official GDC · CC BY 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Bennett_foddy_gdc_2018.jpeg">原始照片</a> · <a href="https://creativecommons.org/licenses/by/2.0/">许可条款</a></figcaption>
</figure>

## 改重力以前，先判断画面上的哪一种关系出了问题

先录一段角色从平台落地的画面。记录落下的时间，以及在这一段里经过了多少个角色身高。Foddy 提醒听众，场景里的东西如果做得过大，同一个重力加速度在画面里就显得慢。他接着展示按特定身高假设换算的马里奥跳跃，说明设计师可以在尺度一致后，有目的地追求比现实更快的落地。[04:28，重力和单位](https://www.youtube.com/watch?v=NwPIoVW65pE&t=268s) · [05:09，平台动作里的重力选择](https://www.youtube.com/watch?v=NwPIoVW65pE&t=309s)

再看箱子与小球相撞的一瞬间。观众通过两个物体速度变化的差别推断哪个更重。单独给箱子一个漂亮的质量值，画面里却缺乏能和它对照的东西，重量感仍可能读不出来。反过来，把一颗极轻的小球夹在两个重块之间，又会考验相邻接触能否稳定地一起成立。这里的设计预算包括关卡结构：能让玩家感到大物件沉重的接触，不一定非要发生在一个狭窄夹角里。[14:40，为什么大物件显得重](https://www.youtube.com/watch?v=NwPIoVW65pE&t=880s) · [16:00，轻重物件夹持案例](https://www.youtube.com/watch?v=NwPIoVW65pE&t=960s)

## 同一句“加精度”，可能改的是两道不同的题

讲者先让听众把一个物理步粗略想成两件事：预测物体将到达哪里，再处理相互接触或关节连接带来的约束。这是理解演示的简化模型。若离散采样的两个端点都没有碰到一面薄墙，求解阶段可能根本拿不到这对接触；增加已有约束的迭代次数，就没有机会修复这次漏检。缩小物理步或检查整段运动路径才直接针对这个现象。[06:08，演示采用的两阶段图解](https://www.youtube.com/watch?v=NwPIoVW65pE&t=368s) · [08:16，隧穿与物理更新频率](https://www.youtube.com/watch?v=NwPIoVW65pE&t=496s) · [09:10，检查整段路径的代价](https://www.youtube.com/watch?v=NwPIoVW65pE&t=550s)

《Super Pole Riders》的撑杆回答另一个问题。杆由一串本应保持刚性的连接组成。一次修正一对相邻段，后面的修正可能扰动前面那对，所以整条杆要花时间才恢复形状。Foddy 希望玩家看到的恰好是会弯的杆。另一个项目若真要表现硬杆，先问是否需要这么多节，再试增加约束迭代。诊断时可以分别记录“有无接触”与“连接拉长了多少”，不要只记录总帧率。[11:48，撑杆的分段结构](https://www.youtube.com/watch?v=NwPIoVW65pE&t=708s) · [12:52，求解迭代次数](https://www.youtube.com/watch?v=NwPIoVW65pE&t=772s) · [13:41，迭代难以解决的卡住案例](https://www.youtube.com/watch?v=NwPIoVW65pE&t=821s)

## 在 UE 5.3.2 给两个问题做一次可重复的区分

在独立空白编辑器世界里，将引擎方块缩成一堵阻挡查询的薄墙，世界 X 范围为 9–11 cm。让半径 1 cm 的查询球沿 X 从 0 走到 20 cm，球心与墙等高。用同一个世界、同一面墙做下面两种查询。表中的命中均核对了返回的是这面墙。

| 查询 | 编辑器实际读数 |
| --- | --- |
| 球在 X = 0、10、20 三处分别与墙重叠吗？ | 否、是、否 |
| 从 0 到 20 做一次 Sphere Trace，首次阻挡在哪？ | 时间比例 0.40，球心 X ≈ 8，接触点 X = 9 |

假设球按 1,000 cm/s 匀速移动。一帧 20 ms，只查首尾两次，两次都会错过墙；改为 10 ms，中间新增的采样落在墙里。一次扫掠可以在同样的 20 ms 路径中报告首次阻挡，球心先到 8，球面才恰好碰到墙的左面 9。下面是本次扫掠的调用，`world` 是实验编辑器世界。这里比较的是显式几何查询；让游戏中的刚体开启 CCD 后还涉及接触响应、速度和后续模拟，需要另测。[UE 5.3 球体扫掠 API](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3#unreal.SystemLibrary.sphere_trace_single) · [HitResult 字段](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/HitResult?application_version=5.3)

```python
hit = unreal.SystemLibrary.sphere_trace_single(
    world, unreal.Vector(0, 0, 200), unreal.Vector(20, 0, 200),
    1.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1,  # 半径 1 cm，场景中墙阻挡此通道
    False, [], unreal.DrawDebugTrace.NONE, False,  # 查询简单碰撞，保留场景中的墙
)
```

## 有些物理问题应该在关卡里解决

讲演后半段还讨论了高速运动的阻力、绕过接缝的碰撞形体，以及一块被脚本驱动的平台把小球推入死角的情形。最后这个例子尤其适合评审：如果平台的终点与墙之间连一个球的空间都没留下，就先决定游戏规则。平台应当停住、球该从侧面离开，还是应该重新布置运动路径？确定玩家能预期的结果，再选择碰撞设置，往往比盲调阻尼快。[18:33，阻力曲线](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1113s) · [19:55，平台把球推入死角](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1195s)

Foddy 在结尾把十六个物理参数映射到 MIDI 控制器的滑杆和旋钮，现场调试能让彼此牵连的参数一起变化。可以把这个办法带进 UE 评审：先录下能复现问题的一次输入，再暴露重力、运动速度和碰撞体尺寸。每次保留一组能重复播放的参数，把候选方案并排看。目标要能被描述成一件可观察的事，例如“落地更快，同时箱子静止后不再持续小跳”。[21:49，十六个参数的输入面板](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1309s) · [23:00，讲者总结](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1380s)
