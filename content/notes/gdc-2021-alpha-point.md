---
title: "《Alpha Point》的一地碎石，为什么最后先查水面的阴影？"
subtitle: "跟 The Coalition 在 Xbox Series X 上追踪一次 6.3 ms 的阴影开销，读懂三角形数、渲染通道耗时与整帧预算之间的区别。"
kind: "GDC 精读"
group: "GDC 2021"
year: "2021"
categories: ["gdc", "engine"]
keywords: ["Alpha Point", "The Coalition", "Colin Penty", "Kate Rayner", "Nanite", "Lumen", "Virtual Shadow Maps", "VSM", "虚拟阴影贴图", "TSR", "GPU 性能", "PIX", "Groom", "模块化地面"]
speakers: ["Kate Rayner", "Colin Penty"]
status: "全场转录精读"
related: ["gdc-2021", "gdc-2023"]
sources:
  - label: "GDC Vault · 正式场次及录像"
    url: "https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo"
  - label: "GDC 原始播放器 · 可开启 English 字幕"
    url: "https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590"
  - label: "Unreal Engine 官方频道 · 完整演讲"
    url: "https://www.youtube.com/watch?v=X2FBFFBDJf0"
  - label: "Epic 技术文档 · 虚拟阴影贴图与 GPU 分析"
    url: "https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine"
---

如果一条有上亿个三角形的走廊跑不够快，你会先让美术减面，还是打开 GPU 捕获？The Coalition 的 Colin Penty 在《Alpha Point》里测到，1080p 下虚拟阴影贴图耗时约 6.3 ms。他沿 PIX 捕获检查高开销投影物，发现其中有大片贴地的水和沙。关掉这些物体的投影，原地砖和雕刻仍在，阴影通道降到约 3.0 ms。要理解这次删掉的工作，得先知道水面为什么会是独立的一层。[GDC 完整录像，36:48–37:46](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo)

**材料与测试条件**　本文通读正式播放器的整条英语字幕，包含 Kate Rayner 的开场、Penty 的环境与角色测试，以及最后的致谢。下文时间按 GDC Vault 播放进度。时点 09:32–09:54 交代了环境演示的条件：UE5 Early Access、Xbox Series X、30 FPS 电影镜头、约 1080p–1440p 内部输入、TSR 输出 4K。44:06 起才讨论以 60 FPS 为目标的交互测试。原场约 59 分钟，Epic 另有官方频道版本。[GDC 字幕播放器](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590) · [Epic 完整演讲](https://www.youtube.com/watch?v=X2FBFFBDJf0)

## 美术面对的第一个预算是返工时间

**12:18–13:33。** 砖纹做在贴图上，觉得砖太大，可以先试着改纹理平铺比例。砖缝已经刻进高模时，这样调 UV 救不了轮廓。团队会先做粗雕，把角色放在同一场景里，按玩家视点看细节尺度，再决定是否精雕。讲者说，当时美术做起来顺手的单件资产约为 30 万–50 万个三角形；试到百万级，UV 编辑以及重新导入开始拖慢迭代。这个范围记录的是一组艺术家及其工具在该次试验中的工作体验，用它给另一个项目定每件道具的硬上限，答不上“真正慢的是哪一步”。[讲者的粗雕、人物参照与 DCC 测试](#alpha-material)

**25:43–27:29。** Penty 用一个 20 米见方的房间估算，如果整块地面都做成唯一高模，一间就可能带来约 2,000 万个三角形。团队把可复用的石面几何做成由蓝图平铺的模块，又让蓝图生成独立的普通网格来铺水或沙。美术可以在覆盖层画顶点色，用 World Position Offset 调整网格位置、用 Pixel Depth Offset 处理相接的深度观感。同一个石面仍然可以干燥、积水或被沙掩住。这个选择也解释了后来 GPU 捕获里为何会出现一个面积极大、没有使用 Nanite 的地面覆盖层。[讲者的地面蓝图与叠层示例](#alpha-material)

## 测完几何，再数一遍它参加了哪些通道

**36:48–37:46。** 覆盖层在画面里负责表现水和沙，组件上的投影开关又让它参与生成阴影。Penty 先在 PIX 里看见个别大型投影物约占 0.7 ms，再逐项核实它们是什么、是否需要留下这道影子。关掉这批投影后，6.3 ms 变为约 3.0 ms，节省约 3.3 ms，相当于该次测试中这个阴影通道的约 52%。只报价“性能提升 52%”会丢掉最重要的分母。今天的 Epic 文档也区分了写入阴影深度与在画面中投射阴影的成本，指出需要重绘的页数和写入这些页的几何都会影响前者。[演讲中的 PIX 捕获](#alpha-shadow) · [Epic 的 VSM 性能分析](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)

**38:08–38:53。** 同一台 Series X、1080p，朝走廊看时，讲者列出的 Nanite 成本约 2.095 ms；转身贴近墙面，约 2.0 ms。两次取样说明这两个视角的这项成本相近。植被、水沙叠层和角色还走常规渲染路径，这个场景的常规 Base Pass 与 Prepass 合计约 1.185 ms。因此“我只看一面墙也花 2 ms”不能说明其他 3D 内容免费，更不能说明转身后整帧只花 2 ms。下一次捕获仍需带上阴影、材质与其他实际可见对象。[走廊、墙面与常规通道的比较](#alpha-shadow)

## 同一份画面，把质量、显存和帧率分开交账

| GDC 原片定位 | 讲者实际比较了什么 | 从这个结果能决定什么 |
| --- | --- | --- |
| 28:21–29:08 | Series X 上将 1440p 重建到 4K，报告 TSR 约 2.7 ms；1080p 重建到 4K，约 2.23 ms。对照画面关注草叶、沙石细节。 | 降低输入分辨率有成本收益。要决定能否接受，需另看目标细节在运动中能否读清。 |
| 32:31–33:41 | 该场景的 Lumen 质量 1.0 约 5.6 ms，0.25 约 4.4 ms，团队另试的自定义配置约 3.688 ms。降低 GI 品质后，他们也遇到局部闪烁和拖影。 | 保留移动镜头的画质记录，才知道省下来的时间来自哪里、代价落在什么地方。 |
| 43:12–43:48 | 44 个独立物件的静态网格内存项约 61 MB，同时另报 512 MB 的 Nanite 流送池和超过 1 GB 的 Nanite 总项。讲者提醒这里只有走廊与房间。 | 61 MB 描述的是一个分类。评估完整关卡时还要留出相邻房间在过渡时驻留、更多角色同时出现的空间。各统计项未经归属核对不能直接加总。 |
| 44:06–44:49 | 在开发构建中走动，目标 60 FPS，讲者报告平均约 46 FPS、GPU 约 21 ms。Lumen 和虚拟阴影开销排在前面，之后是 TSR 和 Nanite。 | 60 FPS 给整帧约 16.67 ms。先找实际超过预算的通道，再选要换回的毫秒数。前面的 30 FPS 演示片不能代替这条测量。 |
| 54:09–54:42、56:02–56:25 | 环境测试之后另做的人物近景中，约 1080p 的特定镜头，Groom 毛发约 8.7 ms；关闭发丝天空光环境遮蔽，一次测试省约 2.5 ms。后段才介绍把角色放回环境的在制镜头。 | 同一台主机也有不同的画面负载。不能把独立角色近景的 8.7 ms 直接加进走廊的 21 ms，然后据此宣布组合场景的帧率。 |

这些数据均来自 2021 年演讲所述构建、镜头与硬件。表格最后一列是本文据此提出的制作判断；当代 UE5 项目的预算仍需自己的捕获。[原始字幕与数据定位](#alpha-budget)

## UE 编辑器练习：给一滩水做投影开关的 A/B 测试

**问题。** 关掉水面自身的投影，能否保住石柱、台阶投在地面上的影子，同时减少 GPU 工作？在支持 VSM 的 UE5 测试工程中新建关卡，摆一条六块重复石砖构成的短廊、一根立柱、一盏固定位置的可移动光源。加一层关闭 Nanite 的普通静态网格作为浅水覆盖层。给它低粗糙度的不透明测试材质，确保 A 组确实能写入阴影深度。让它略高于砖面以避免深度冲突，并保留从侧面看得见的边界。让镜头用五秒从廊口走近柱脚，再贴近水面。固定内部与输出分辨率、画质、光照、路程和播放速度。

1. **A 组。** 保留覆盖层组件的 `Cast Shadow`。先走一遍预热，再从相同起点录三遍。用 GPU Profiler 或平台抓帧工具记录整帧 GPU、Shadow Depths 和 Shadow Projection。另存柱脚、水面边缘、跨过第一块砖时的截图。
2. **B 组。** 只取消水面覆盖层的 `Cast Shadow`，不动石砖、立柱或光源。照 A 组重跑。检查柱影是否还在；把两版水面边缘放大，寻找漏光、漂浮感或消失的接触轮廓。把工具标为缓存复用的页和需要重新绘制的页分别观察。[Epic 文档里的缓存、可视化与 GPU 分析](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)
3. **解释差值。** 按同一镜头位置对齐数据，记录各次整帧与两项阴影耗时。若 Shadow Depths 降了而整帧变化小，保留两组数并检查其他通道或瓶颈。若两版差值落在三次重复的波动之内，就写“本关卡未分辨出收益”，再查覆盖层是否原本就很小、阴影页是否一直在复用。还可另做一对让光源缓慢移动的 A/B，观察缓存页需要重绘的情况，把它与固定光源的两组分开记录。如果画面缺少必要的轮廓，保留 A，或把投影区域做小后开下一轮独立测试。

上面的五秒移动镜头还可以用来检查关卡的其他视角。我们先把相机固定下来，单独看一个覆盖层参加了哪些阴影绘制。

## Windows 实测：关掉覆盖层投影，柱影还在吗？

在 UE 5.3.2 里，把一张有轻微起伏的蓝色不透明网格铺在地板上。它宽 20 米、深 8 米，由 65,536 个普通三角形组成。六根柱子的投影一直开着。同一机位下，左图开启覆盖层的 `CastShadow`，右图关闭。放大靠左的蓝色边缘，能看到覆盖层投向地板的细暗边消退。再看右侧几根柱子，长影依然落在蓝面上。关掉组件对外投影后，它仍能接收其他物体的阴影。

<a href="../../labs/ue53-vsm-cast-shadow.webp"><img src="../../labs/ue53-vsm-cast-shadow.webp" width="1280" height="360" loading="lazy" decoding="async" alt="同一地板和柱子的两次捕获。左侧蓝色覆盖层在边缘投下细影，右侧边缘细影消退，两图的柱影仍在。">打开原尺寸同机位对照图</a>

测试用 GeForce RTX 4060 Laptop GPU，以 D3D12、SM6 在 640 × 360 下渲染。两次分别启动 UE，各预热 90 帧，固定灯与转动灯分别按相同顺序交替测试开关。每个状态保持 36 帧，在该段第 24 个步进点请求一次 `ProfileGPU`。下表是 **RenderVirtualShadowMaps(Non-Nanite)** 的 GPU 耗时。每格 8 次捕获，括号内为最小到最大值。

| 方向光 | 覆盖层投影开 | 覆盖层投影关 | 该通道的 draw 数 |
| --- | --- | --- | --- |
| 固定角度 | 1.40 ms（0.20–5.04） | 0.42 ms（0.10–0.51） | 每次均从 8 减至 7 |
| 每帧转动 0.12° | 1.70 ms（1.07–2.24） | 0.59 ms（0.41–0.95） | 每次均从 8 减至 7 |

**面试追问：这能给关卡多留 1 ms 吗？** 这 32 帧能稳定确认的是该通道少了一次绘制，而且画面中的柱影保住了。把整个固定灯组的捕获摊开，整帧 GPU 耗时在 2.06–15.10 ms 之间；采样期间整卡时钟也从 225 MHz 到 1890 MHz。要给上线关卡定预算，还要换回目标硬件、实际分辨率与代表性镜头。讲者在 Series X 上测到的 3.3 ms 和这台笔记本的通道数据分别属于各自的场景。

工程内的 `VsmProbeMode.cpp` 生成覆盖层、固定相机并切换投影。下载后可直接重算随附的逐帧记录，也可以用自己的 UE 5.3.2 和 D3D12 显卡重新采集。[下载最小工程、原始截图和 32 次 GPU 捕获摘录（ZIP）](/labs/ue53-vsm-cast-shadow-repro.zip)

<details>
<summary>按 GDC 录像时间核对原始材料</summary>

<a id="alpha-material"></a>

**资产与模块。** [09:32，Early Access 与演示条件](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_95.vtt) · [12:18，先做粗雕](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_123.vtt) · [12:53，美术实际选用的范围](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_128.vtt) · [13:23，UV 编辑瓶颈](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_133.vtt) · [26:03，房间的估算](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_260.vtt) · [26:26，平铺蓝图](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_264.vtt) · [26:40，普通水沙网格](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_266.vtt)

<a id="alpha-shadow"></a>

**阴影与常规通道。** [36:48，起初的阴影耗时](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_367.vtt) · [37:03，单个大型投影物](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_370.vtt) · [37:22，关闭后的阴影耗时](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_373.vtt) · [37:43，水面误开投影](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_376.vtt) · [38:14，看走廊的 Nanite 耗时](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_381.vtt) · [38:41，Base Pass 与 Prepass](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_386.vtt)

<a id="alpha-budget"></a>

**预算与实测边界。** [28:21，TSR](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_283.vtt) · [32:31，Lumen 质量档](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_324.vtt) · [33:29，闪烁问题](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_334.vtt) · [43:12，网格内存](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_431.vtt) · [44:22，开发构建平均帧率](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_443.vtt) · [54:09，人物近景](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_541.vtt) · [54:30，发丝天空光环境遮蔽](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_544.vtt) · [56:02，组合镜头仍在制作](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_559.vtt)

以上小链接打开对应时段的原始英语字幕；希望观看连续影像时，可在[正式播放器](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590)拖动至所列时间。

</details>
