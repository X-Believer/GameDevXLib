---
title: "先查阴影通道：重读 GDC 2021《Alpha Point》中的虚拟阴影贴图、Nanite 分工与覆盖层实测"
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

## 测完几何，再数一遍它参加了哪些通道

在 Xbox Series X 1080p 分辨率下的相关走廊捕获画面中，The Coalition 的 Colin Penty 率先使用 PIX 排查虚拟阴影贴图中的高开销投影物。他在排查中发现个别投影物耗时约 0.7 ms，顺藤摸瓜定位到了大块贴地覆盖的水沙层。取消这些贴地覆盖物的投影属性后，底部的石砖与雕刻依然完整保留，但整个阴影通道耗时从约 6.3 ms 降至 3.0 ms，直接省下约 3.3 ms。需要严谨界定的是，高达 52% 的降幅分母是该阴影通道本身，绝不能误写为整帧耗时。 [GDC 完整录像，36:48–37:46](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo) · [演讲中的 PIX 捕获](#alpha-shadow)

对照当前的 Epic 官方文档，虚拟阴影贴图的开销被明确拆分为写阴影深度与投射阴影两类，其中页重绘以及参与渲染的几何体体量直接影响写阴影深度阶段。 [Epic 的 VSM 性能分析](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)

为了精准核对演讲细节，本站通读了正式播放器约 59 分钟的完整英文字幕，内容涵盖 Kate Rayner 的开场以及环境与角色测试环节。在 GDC Vault 时间轴 09:32 至 09:54 处，演讲明确说明演示基于 UE5 Early Access 与 Xbox Series X 平台，针对 30 FPS 电影镜头设定，采用约 1080p 至 1440p 的内部分辨率输入并通过 TSR 超分辨率输出 4K；而从 44:06 起，演讲转入以 60 FPS 为目标的交互式场景测试。此外，Epic 官方频道也收录了该演讲的公开视频版本。 [GDC 字幕播放器](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590) · [Epic 完整演讲](https://www.youtube.com/watch?v=X2FBFFBDJf0)



## 美术面对的第一个预算是返工时间

传统贴图工作流中可以通过修改平铺比例轻松调整砖缝疏密，但在直接雕刻高模的工作流里，一旦砖缝刻进模型就无法靠改平铺比例重塑轮廓，因此团队在粗雕阶段后就必须先把角色放入场景中校验比例尺度。当时的制作管线中，30 万至 50 万三角形是单件资产能够流畅推进的舒适区间；一旦迈向百万级三角形，UV 展开与反复重导入的耗时会明显拖慢美术迭代节奏，但这属于制作效率考量而非引擎硬上限。 [讲者的粗雕、人物参照与 DCC 测试](#alpha-material)

一片20米见方的唯一高模地面估算约包含2000万个三角形，为了优化这一开销，团队转而采用蓝图平铺可复用的雕刻石面，并另行生成普通的非Nanite网格来铺设水或沙。这种覆盖层支持绘制顶点色，同时结合World Position Offset调整网格位置，并利用Pixel Depth Offset处理表面相接处的深度观感。借助这套组合方案，同一片石面得以呈现出干燥、积水或被沙掩住三种不同的状态示例。 [讲者的地面蓝图与叠层示例](#alpha-material)



## 同一份画面，把质量、显存和帧率分开交账

在帧时间表现上，Xbox Series X 1080p 同一走廊视角下，Nanite 通道耗时为 2.095 ms，贴近墙面视角时约为 2.0 ms，这两组数据仅用于对比两个不同视角下该单一通道的开销变化；常规网格的 Base Pass 加上 Prepass 合计约 1.185 ms，场景中的植被、水沙覆盖层以及角色依然走常规渲染路径。分析性能时必须将视觉质量、显存占用与帧时间拆开独立评估。例如在该演示中，从 1440p 重建到 4K 的 TSR 耗时约 2.7 ms，1080p 输入下则约 2.23 ms；草叶与沙石在动态下的运动可读性也需要单独验证，同时所有演讲中的性能读数均只代表 2021 年特定引擎构建下的表现。 [走廊、墙面与常规通道的比较](#alpha-shadow) · [原始字幕与数据定位](#alpha-budget)

| GDC 原片定位 | 讲者实际比较了什么 | 从这个结果能决定什么 |
| --- | --- | --- |
| 28:21–29:08 | Series X 上将 1440p 重建到 4K，报告 TSR 约 2.7 ms；1080p 重建到 4K，约 2.23 ms。对照画面关注草叶、沙石细节。 | 降低输入分辨率有成本收益。要决定能否接受，需另看目标细节在运动中能否读清。 |
| 32:31–33:41 | 该场景的 Lumen 质量 1.0 约 5.6 ms，0.25 约 4.4 ms，团队另试的自定义配置约 3.688 ms。降低 GI 品质后，他们也遇到局部闪烁和拖影。 | 保留移动镜头的画质记录，才知道省下来的时间来自哪里、代价落在什么地方。 |
| 43:12–43:48 | 44 个独立物件的静态网格内存项约 61 MB，同时另报 512 MB 的 Nanite 流送池和超过 1 GB 的 Nanite 总项。讲者提醒这里只有走廊与房间。 | 61 MB 描述的是一个分类。评估完整关卡时还要留出相邻房间在过渡时驻留、更多角色同时出现的空间。各统计项未经归属核对不能直接加总。 |
| 44:06–44:49 | 在开发构建中走动，目标 60 FPS，讲者报告平均约 46 FPS、GPU 约 21 ms。Lumen 和虚拟阴影开销排在前面，之后是 TSR 和 Nanite。 | 60 FPS 给整帧约 16.67 ms。先找实际超过预算的通道，再选要换回的毫秒数。前面的 30 FPS 演示片不能代替这条测量。 |
| 54:09–54:42、56:02–56:25 | 环境测试之后另做的人物近景中，约 1080p 的特定镜头，Groom 毛发约 8.7 ms；关闭发丝天空光环境遮蔽，一次测试省约 2.5 ms。后段才介绍把角色放回环境的在制镜头。 | 同一台主机也有不同的画面负载。不能把独立角色近景的 8.7 ms 直接加进走廊的 21 ms，然后据此宣布组合场景的帧率。 |



## UE 编辑器练习：给一滩水做投影开关的 A/B 测试

在着手对比之前，我们先看一组尚待实施的虚幻引擎编辑器五秒移动镜头A/B测试建议：在启用了虚拟阴影贴图（VSM）的工程中，先用六块重复石砖搭建一条短廊，并配置一根立柱与一盏固定位置的可移动光源；随后，在石砖上方增加一块关闭Nanite的普通浅水覆盖网格，该网格需使用低粗糙度、不透明的测试材质，以确保开启投影的A组能够正常写入阴影深度，同时其高度应略高于石砖以避免深度冲突，并在侧面留出边界。

测试全程锁定内外分辨率、画质等级与光照参数，让相机沿同一条贴近水面的路径移动五秒；先完整预热运行一遍以稳定缓存，随后 A 组开启浅水层的 Cast Shadow 并连续录制三遍，B 组仅关闭浅水层的 Cast Shadow 开关同样录制三遍。

对比数据时需同步考察整帧 GPU 耗时、Shadow Depths 耗时、Shadow Projection 耗时以及缓存页的复用率与重绘情况，同时在画面上逐一核对立柱投影、水面深度边缘以及潜在的漏光问题。所有采样必须按相机空间位置严格对齐；如果关闭投影后的耗时变化落在三次重复录制的自然波动区间内，就应如实记录为未分辨出明确收益。若需测试动态光源下的页重绘开销，可另行搭建缓慢旋转光源的对照组，切勿将其混入固定光源测试组；一旦关闭投影导致水面边缘的轮廓接地感缺失，则应保留投影属性或缩小覆盖区域后重新测试。 [Epic 文档里的缓存、可视化与 GPU 分析](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)



## Windows 实测：关掉覆盖层投影，柱影还在吗？

与上述移动镜头提议不同，以下内容基于本站已完成的一组静机位实测数据。测试运行于Windows平台的UE 5.3.2环境，硬件采用GeForce RTX 4060 Laptop GPU，基于D3D12 SM6与640×360分辨率展开。场景中布置了一块20×8米、包含65536个三角形的起伏蓝色不透明普通非Nanite网格，周围的六根柱子始终开启投影。实测显示，当关闭覆盖层的CastShadow属性后，覆盖层投向下方地板的细微暗边随即消退，而柱子的阴影依然正常投射在蓝色表面上，这表明关闭对外投影并不妨碍该网格接收外部阴影。

<a href="../../labs/ue53-vsm-cast-shadow.webp"><img src="../../labs/ue53-vsm-cast-shadow.webp" width="1280" height="360" loading="lazy" decoding="async" alt="同一地板和柱子的两次捕获。左侧蓝色覆盖层在边缘投下细影，右侧边缘细影消退，两图的柱影仍在。">打开原尺寸同机位对照图</a>

整套采集共执行了两次独立的进程启动，每次启动均先预热90帧。测试中，固定光源组与每帧旋转0.12°的动态光源组分别按相同顺序交替切换覆盖层的开关状态，每个状态持续36帧，并在第24步请求ProfileGPU捕获数据。最终，RenderVirtualShadowMaps(Non-Nanite)通道在每个状态格内完成了8次捕获，总计32次，期间该通道的draw call每次均从8次稳定降至7次，且柱影保持完整。

| 方向光 | 覆盖层投影开 | 覆盖层投影关 | 该通道的 draw 数 |
| --- | --- | --- | --- |
| 固定角度 | 1.40 ms（0.20–5.04） | 0.42 ms（0.10–0.51） | 每次均从 8 减至 7 |
| 每帧转动 0.12° | 1.70 ms（1.07–2.24） | 0.59 ms（0.41–0.95） | 每次均从 8 减至 7 |

在固定光源组的测试过程中，整帧GPU耗时波动于2.06–15.10ms之间，同期观察到的整卡时钟频率则在225–1890MHz范围内变动，但这仅属于同步记录到的现象，不能据此断言所有整帧方差均由动态频率引起，也不能保证该优化在目标上线关卡中能节省1ms，或将其与Xbox Series X的3.3ms数据视为同场实验对比。本次测试由工程内的VsmProbeMode.cpp自动完成覆盖层生成、相机固定与状态切换；读者可通过下载包重新计算逐帧记录，亦可在UE 5.3.2及支持D3D12的硬件环境中重新执行数据采集。 [下载最小工程、原始截图和 32 次 GPU 捕获摘录（ZIP）](/labs/ue53-vsm-cast-shadow-repro.zip)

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
