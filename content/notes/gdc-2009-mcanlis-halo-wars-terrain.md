---
title: "《光环战争》的地形为什么要做成两套数据？"
subtitle: "Colt McAnlis 复盘 Ensemble Studios 如何在 Xbox 360 上雕刻悬岩，为部队生成可通行的地面，并应对 RTS 镜头突然跳转。"
year: "2009"
kind: "GDC 精读"
group: "GDC 2009"
categories: ["gdc","design"]
speakers: ["Colt McAnlis"]
keywords: ["光环战争","Halo Wars","地形渲染","向量位移","SimRep","VisRep","地形编辑器","纹理缓存","地表侵蚀"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 2009 场次目录","url":"https://gdcvault.com/browse/gdc-09/"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=In1wzUDopLM"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=In1wzUDopLM"}]
related: ["gdc-2009","gdc-2021-alpha-point","game-algorithm-navmesh-build"]
---

在一张实时战略地图上，玩家可以从小地图瞬间跳到另一处交战点，剧情镜头也会贴着峡谷飞过。前者要求地表来得及显示，后者会露出俯视时看不见的悬岩和地图边缘。同一张地图还得让几十个单位寻路。Ensemble Studios 的图形程序员 Colt McAnlis 在 GDC 2009 复盘《光环战争》时，把这几种需求拆到不同的数据表示里，再让它们尽量由同一份关卡内容生成。本文核读了 GDC 官方录像所对应的英文机器转录，覆盖 00:03 开场至 1:02:10 问答末段。[GDC 官方录像](https://www.youtube.com/watch?v=In1wzUDopLM) · [英文转录](https://dklassic.github.io/GDC-transcript/?v=In1wzUDopLM)

## 把峭壁从独立模型变成可雕刻的地表

《帝国时代 III》的旧流程是在规则高度场上接入独立的悬崖网格。悬崖网格密得多，能做横向突起，但模型和地表分属两套制作流程，焊接缝、贴图分辨率和纹理过渡都要由美术反复修整。《光环战争》给规则网格的每个顶点存储三轴位移，让美术直接雕出斜伸的岩壁。表面拉长后，原本分给那几格的纹理仍然只有那么多。团队会从邻近的平坦区域挪一些顶点过来，把表面采样铺得更均匀，后来又在导出时自动处理低纹素密度的区域。演讲还展示了基于水流搬运和沉积的侵蚀工具。它能把侵蚀程度输出为蒙版，供美术将裸土刷进沟槽，让地表形状和材质变化来自同一次操作。[04:52，旧悬崖的制作代价](https://www.youtube.com/watch?v=In1wzUDopLM&t=292s) · [10:46，三轴位移与纹素密度](https://www.youtube.com/watch?v=In1wzUDopLM&t=646s) · [55:45，侵蚀蒙版](https://www.youtube.com/watch?v=In1wzUDopLM&t=3345s)

## 容量、解码开销和制作时间要分开量

讲者回顾的首版网格是 4,096 × 4,096 个顶点，仅位置和法线未压缩就约 400 MB。第一种压缩方案把它降到约 32 MB，代价是顶点着色器要采样七张纹理才能重建地形。团队减半网格边长、保持世界覆盖范围以后，美术甚至没察觉到密度已经下降。2,048 × 2,048 个顶点仍然得花很多时间雕刻，最终上限降到 1,280 × 1,280，讲者给出的发布版地形数据占用约为 14 MB。这个数字对应他介绍的那套位移和顶点数据，纹理缓存另算。要验证高密度是否值得，最好同时拿一段低机位镜头看轮廓、测顶点阶段耗时，再让美术实际完成一个地图区域。三个结果可能支持不同的分辨率。[14:46，内存和解码](https://www.youtube.com/watch?v=In1wzUDopLM&t=886s) · [16:49，减密度后的制作反馈](https://www.youtube.com/watch?v=In1wzUDopLM&t=1009s)

## 部队沿着 SimRep 行走，悬岩由 VisRep 表现

位移地形后来按补丁做硬件细分，CPU 根据补丁在屏幕上的投影面积选择细分程度，相邻边缘的密度需一致才能闭合。给部队射线检测和寻路的却是另一份数据。导出器用正交镜头垂直渲染地形，把世界高度写进低分辨率目标，再读回 CPU 作为高度场。关卡人员可以将桥面或飞船甲板标记为参加这次烘焙，不用为了让单位走上甲板再做一张手摆的高度图。问答里 McAnlis 也给出这个办法的边界。一个平面位置只有一份地面高度，部队没法在同一位置同时选择从桥上走和从桥下穿过。指示贴花为了能落到悬岩下方，另有通过深度剥离得到的上下表面数据。贴花落得对，寻路仍然是单层的。[23:49，补丁细分](https://www.youtube.com/watch?v=In1wzUDopLM&t=1429s) · [28:07，渲染和模拟分开](https://www.youtube.com/watch?v=In1wzUDopLM&t=1687s) · [31:12，网格加入高度烘焙](https://www.youtube.com/watch?v=In1wzUDopLM&t=1872s) · [59:22，问答中的单层限制](https://www.youtube.com/watch?v=In1wzUDopLM&t=3562s)

## 缓存预算要经得起从小地图连跳

小地图一按，窗口内可见的地形块可能全部换掉，新的部队网格还会与它争用纹理解压预算。团队把地形各层的混合搬到纹理空间，在 GPU 上把合成后的各通道压缩并放进缓存。提前分配好缓存，再让纹理头指向对应内存，省掉反复创建资源的开销。讲者也提到，仅按最近使用情况淘汰页面，在这种跳转模式下不够可靠。要把经验用到今天的项目上，可以录两条同样长的镜头轨迹，一条平移穿过地图，一条在两个战区反复跳转。分别记录纹理就绪时间和最慢几帧，同时在一小段有上下两条路的桥面上验证单位到底能走哪一层。前者检验渲染数据多久能跟上镜头，后者检验简化的模拟数据有没有保住玩家期待的走法。[36:42，小地图跳转的纹理负担](https://www.youtube.com/watch?v=In1wzUDopLM&t=2202s) · [38:18，纹理合成与缓存](https://www.youtube.com/watch?v=In1wzUDopLM&t=2298s) · [40:19，页面淘汰](https://www.youtube.com/watch?v=In1wzUDopLM&t=2419s)
