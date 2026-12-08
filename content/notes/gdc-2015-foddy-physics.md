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

测试反馈里冒出一句“感觉很飘”，团队往往最先想到改重力，但这句话能指向完全不同的毛病。角色下落太慢、木箱轻轻一碰就飞出去，或者双脚着地还在滑，都可能被归为同一种观感。Bennett Foddy 拿《QWOP》举例时指出，低重力、滑脚和松软的关节可能同时出现在同一个角色身上，只调一个重力参数再等下一轮反馈，很难分清玩家到底在说哪一项。[01:17，拆解“飘”的不同观感](https://www.youtube.com/watch?v=NwPIoVW65pE&t=77s) · [02:10，讲者检讨 QWOP](https://www.youtube.com/watch?v=NwPIoVW65pE&t=130s)

本文依据官方录像的 527 条英语机器字幕整理，范围从开场到 23:58 的致谢为止。讲者另行公开的速查表标注为 2018 年秋季课程材料，可用于核对术语；文末的 Unreal Engine 实验是本站在 5.3.2 上独立完成的验证。[GDC 官方场次](https://www.gdcvault.com/play/1021921/Designing-with-Physics-Bend-the) · [完整字幕](https://dklassic.github.io/GDC-transcript/?v=NwPIoVW65pE) · [作者的阅读入口](https://foddy.net/blog/2017/01/physics-tips-for-game-developers/)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/foddy-gdc-2018.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Bennett Foddy 在 2018 年 GDC 会场">
  <figcaption>Bennett Foddy 在 2018 年 GDC 的讲者照片。本文分析的是他在 2015 年的另一场演讲。<br>Official GDC · CC BY 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Bennett_foddy_gdc_2018.jpeg">原始照片</a> · <a href="https://creativecommons.org/licenses/by/2.0/">许可条款</a></figcaption>
</figure>

<span id="改重力以前先判断画面上的哪一种关系出了问题" aria-hidden="true"></span>

## 先看尺度与参照，再决定是否动重力

排查下落手感时，可以先录一段角色从平台跌落的画面，记下落地耗时以及这段位移相当于多少个角色身高。Foddy 提到，如果场景里的物体做得偏大，同样的重力加速度在画面上看起来就会变慢；他随后按假设的角色身高推算马里奥跳跃，说明在画面尺度统一之后，设计师可以有意识地选择比现实更快的下落速度。[04:28，重力和单位](https://www.youtube.com/watch?v=NwPIoVW65pE&t=268s) · [05:09，平台动作里的重力选择](https://www.youtube.com/watch?v=NwPIoVW65pE&t=309s)

看重量感则要看碰撞前后的速度变化对比，而不是只盯着某个质量数字。箱子配了合适的质量，但如果场景里缺少可对照的物体，观感上依然未必沉重；反过来，把很轻的小球夹在两个重块之间，会让求解器同时面对多处相邻接触的约束。关卡布置在这里留出了调整空间，体现质量对比的接触未必非得塞进狭窄夹角里。[14:40，为什么大物件显得重](https://www.youtube.com/watch?v=NwPIoVW65pE&t=880s) · [16:00，轻重物件夹持案例](https://www.youtube.com/watch?v=NwPIoVW65pE&t=960s)

<span id="同一句加精度可能改的是两道不同的题" aria-hidden="true"></span>

## 区分漏检与约束松弛，别把两类问题混为一谈

Foddy 把单个物理步简化成两段来看：先预测物体将去往哪里，再处理接触或关节带来的约束。按这个简化模型，如果离散步首尾两个采样点都没碰到薄墙，求解阶段就拿不到这对接触，再怎么增加已有约束的迭代次数也补不回漏掉的碰撞，得靠缩小时间步或沿整段路径检测来处理。[06:08，演示采用的两阶段图解](https://www.youtube.com/watch?v=NwPIoVW65pE&t=368s) · [08:16，隧穿与物理更新频率](https://www.youtube.com/watch?v=NwPIoVW65pE&t=496s) · [09:10，检查整段路径的代价](https://www.youtube.com/watch?v=NwPIoVW65pE&t=550s)

《Super Pole Riders》里的撑杆则是另一回事，它由一串本应保持刚性的连接组成。修正一对相邻段时，后面的修正可能把前面刚调好的那对又带偏，整条杆因此要花时间才能恢复形状，而这种弯曲恰恰是 Foddy 想要呈现给玩家的效果。如果某个项目确实需要硬杆，可以先考虑是否需要那么多节，再尝试增加约束迭代，排查时要把“是否检测到接触”和“连接拉长了多少”分开记录，单看帧率说明不了这两件事。[11:48，撑杆的分段结构](https://www.youtube.com/watch?v=NwPIoVW65pE&t=708s) · [12:52，求解迭代次数](https://www.youtube.com/watch?v=NwPIoVW65pE&t=772s) · [13:41，迭代难以解决的卡住案例](https://www.youtube.com/watch?v=NwPIoVW65pE&t=821s)

<span id="在-ue-532-给两个问题做一次可重复的区分" aria-hidden="true"></span>

## 在 Unreal Engine 5.3.2 里做可复现的查询对照

在单独的空白编辑器世界里，把引擎方块缩放成一块阻挡查询的薄墙，覆盖世界 X 坐标 9 到 11 cm，再让半径 1 cm 的查询球在墙高处从 X = 0 移动到 X = 20 cm。用同一套场景和同一面墙跑两种查询，并逐条核对命中返回的是否为这面墙。

| 查询 | 编辑器实际读数 |
| --- | --- |
| 球在 X = 0、10、20 三处分别与墙重叠吗？ | 否、是、否 |
| 从 0 到 20 做一次 Sphere Trace，首次阻挡在哪？ | 时间比例 0.40，球心 X ≈ 8，接触点 X = 9 |

当球速为每秒 1,000 cm 时，20 ms 的一帧刚好走完这段路程，只查首尾两点会两次都错过薄墙，改成 10 ms 步长则会在墙内多出一个采样点。改用沿原 20 ms 路径做扫掠，系统会在球心到达 X = 8、球面刚触及墙体左缘 X = 9 时报告首次阻挡；下面这段调用以 `world` 作为实验编辑器世界，测的是显式几何查询，若给刚体开启 CCD，接触响应、速度变化与后续模拟还需要单独测试。[UE 5.3 球体扫掠 API](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/SystemLibrary?application_version=5.3#unreal.SystemLibrary.sphere_trace_single) · [HitResult 字段](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/HitResult?application_version=5.3)

```python
hit = unreal.SystemLibrary.sphere_trace_single(
    world, unreal.Vector(0, 0, 200), unreal.Vector(20, 0, 200),
    1.0, unreal.TraceTypeQuery.TRACE_TYPE_QUERY1,  # 半径 1 cm，场景中墙阻挡此通道
    False, [], unreal.DrawDebugTrace.NONE, False,  # 查询简单碰撞，保留场景中的墙
)
```

<span id="有些物理问题应该在关卡里解决" aria-hidden="true"></span>

## 用关卡规则兜底死角，再用可回放参数做评审

演讲后半段还涉及高速运动下的阻力、跨越接缝的碰撞体形状，以及脚本驱动的平台把小球推向死角的情况。最后这个死角场景很适合做评审：如果平台终点到墙之间的空隙小于一个球的宽度，就先定下游戏规则，是让平台停下、让球往侧面挤出，还是调整运动路径，想清楚预期结果再选碰撞设置，通常比反复调阻尼省时间。[18:33，阻力曲线](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1113s) · [19:55，平台把球推入死角](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1195s)

Foddy 在结尾把十六个物理参数接到 MIDI 控制器的旋钮和滑杆上，方便边调边看相互影响。Unreal Engine 评审也可以借用这个思路，先录下一段能稳定复现问题的输入，再把重力、速度和碰撞体尺寸暴露出来，每次存一组可重复播放的参数做横向对比，并定下可观察的目标，比如落地更快同时箱子停稳后不再反复小跳。[21:49，十六个参数的输入面板](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1309s) · [23:00，讲者总结](https://www.youtube.com/watch?v=NwPIoVW65pE&t=1380s)
