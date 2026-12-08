---
title: "《光环战争》为什么把地形拆成多份数据？"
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

在一张实时战略地图上，玩家点一下小地图就能把镜头瞬间切到另一处交战区，过场镜头又会贴着峡谷低空掠过，同时还有几十个单位等着寻路。Ensemble Studios 的图形程序员 Colt McAnlis 在 GDC 2009 复盘《光环战争》时，把渲染、寻路和缓存这些需求拆到不同的数据表示里，并尽量让它们从同一份关卡内容派生出来。本文核读了 GDC 官方录像对应的英文机器转录，时间范围从 00:03 开场到 1:02:10 问答结尾。[GDC 官方录像](https://www.youtube.com/watch?v=In1wzUDopLM) · [英文转录](https://dklassic.github.io/GDC-transcript/?v=In1wzUDopLM)

<span id="把峭壁从独立模型变成可雕刻的地表" aria-hidden="true"></span>
## 把悬岩放进可雕刻网格，同时分别量测预算

《帝国时代 III》早先的做法是在规则高度场上拼接单独的悬崖网格，这类悬崖网格密度更高、能做横向挑出，但模型和地表分属两套制作管线，接缝、贴图密度与材质过渡都需要美术反复手工修整。[04:52，旧悬崖的制作代价](https://www.youtube.com/watch?v=In1wzUDopLM&t=292s) 《光环战争》改成在规则网格的每个顶点上存三轴位移，美术可以直接在网格上雕出向外悬挑的岩壁。表面被拉扯后，原本分给那片区域的纹素会被摊到更大的岩面上，团队有时会从邻近较平的地面挪一些顶点过来让采样更匀，后来也在导出阶段自动处理低纹素密度的区域。演讲里还演示了基于水流搬运与沉积的侵蚀工具，它能输出侵蚀强度蒙版，让美术在塑形的同时把裸土刷进沟槽。[10:46，三轴位移与纹素密度](https://www.youtube.com/watch?v=In1wzUDopLM&t=646s) · [55:45，侵蚀蒙版](https://www.youtube.com/watch?v=In1wzUDopLM&t=3345s)



## 容量、解码开销和制作时间要分开量

分辨率选多大不能只看画面，内存占用、顶点解码开销和美术制作耗时得拆开来算。McAnlis 回顾最初试过的 4,096 × 4,096 顶点网格，仅未压缩的位置和法线就要大约 400 MB；一种压缩方案把它压到约 32 MB，但顶点着色器需要采样七张纹理才能还原地表。[14:46，内存和解码](https://www.youtube.com/watch?v=In1wzUDopLM&t=886s) 团队在保持世界覆盖范围不变的前提下把网格边长砍半时，美术起初甚至没察觉密度少了；可就算到了 2,048 × 2,048 顶点，雕刻与摆放依然太费时间，最终发布上限降到了 1,280 × 1,280，McAnlis 给出这套位移与相关顶点数据在发布版的占用约为 14 MB，地形纹理缓存则是另一笔预算。要在别的项目里评估分辨率，可以拿低机位镜头看轮廓、测顶点阶段开销，再让美术实际做完一块代表性区域，这三项测试可能指向不同的档位。[16:49，减密度后的制作反馈](https://www.youtube.com/watch?v=In1wzUDopLM&t=1009s)

<span id="部队沿着-simrep-行走悬岩由-visrep-表现" aria-hidden="true"></span>
## 视觉网格用硬件细分，单位走单层高度场

 画面可见的地表后来按补丁做硬件细分，由 CPU 估算补丁在屏幕上的投影面积来决定细分档位，相邻边缘的细分密度必须一致才能避免裂开。 [23:49，补丁细分](https://www.youtube.com/watch?v=In1wzUDopLM&t=1429s) 单位的射线检测和寻路走的是另一套数据：导出器用正交俯视镜头把世界高度写进低分辨率目标，再由 CPU 读回作为高度场，关卡制作者可以把桥面或飞船甲板标记进这次烘焙，从而让单位走上去，不必另外手摆一张高度图。 [28:07，渲染和模拟分开](https://www.youtube.com/watch?v=In1wzUDopLM&t=1687s) · [31:12，网格加入高度烘焙](https://www.youtube.com/watch?v=In1wzUDopLM&t=1872s) McAnlis 在问答里也点明了局限：同一个水平坐标只有一份模拟地面高度，寻路器无法在同一位置同时提供走桥面和走桥下的路线。[59:22，问答中的单层限制](https://www.youtube.com/watch?v=In1wzUDopLM&t=3562s) 指示贴花为了能盖到悬岩下方，另外通过深度剥离生成了上下表面数据，但贴花位置对了，底层寻路依然是单层的。

<span id="缓存预算要经得起从小地图连跳" aria-hidden="true"></span>
## 经得起小地图连跳的纹理缓存与验证方法

 玩家连续点小地图时，镜头内可见的地形块可能整批替换，新进场的单位网格又会和它争抢同一份纹理解压预算。 [36:42，小地图跳转的纹理负担](https://www.youtube.com/watch?v=In1wzUDopLM&t=2202s) Ensemble 把地形混合搬到纹理空间，在 GPU 上把合成后的通道压缩并放进缓存，同时提前预留缓存、让纹理头指向对应区间，减少反复创建资源的开销；McAnlis 也提到，在这种镜头跳转模式下，单靠最近使用来决定淘汰页面并不稳妥。 [38:18，纹理合成与缓存](https://www.youtube.com/watch?v=In1wzUDopLM&t=2298s) · [40:19，页面淘汰](https://www.youtube.com/watch?v=In1wzUDopLM&t=2419s) 若想把这套思路用到当前项目，可以录两条等长的镜头轨迹——一条横穿地图平移，一条在远隔两地的战区之间来回跳——记录纹理就绪时间和最慢几帧，并在有上下双层走法的桥段附近核对单位实际走的是哪一层，借此分别检验渲染能否跟上镜头、简化模拟数据是否保住了玩家预期的路线。
