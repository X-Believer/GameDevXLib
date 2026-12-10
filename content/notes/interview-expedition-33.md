---
title: "《33 号远征队》的大地图，为什么要给坐骑单独做导航？"
subtitle: "从 Sandfall 主程序的完整原访看团队怎样复用镜头、让远处景物可见，并判断坐骑能否在地面落脚。"
kind: "开发者访谈"
group: "开发者访谈"
year: "2025"
categories: ["engine","design","authors"]
keywords: ["Clair Obscur","Expedition 33","光与影","33号远征队","Sandfall Interactive","Tom Guillermin","World Partition","HLOD","NavMesh","Esquie","Sequencer","MetaSounds","动态绑定","世界分区","开发者访谈"]
interviewees: ["Tom Guillermin"]
status: "访谈全文精读"
sources: [{"label":"Epic 对 Sandfall 主程序 Tom Guillermin 的完整原访","url":"https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33"},{"label":"Epic 文档 · World Partition 的 HLOD","url":"https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine"},{"label":"Epic 文档 · 导航网格设置","url":"https://dev.epicgames.com/documentation/unreal-engine/navigation-mesh-settings-in-the-unreal-engine-project-settings"}]
related: ["gdc-2025-mission-kontrol","gdc-2014-camera-mistakes","gdc-2025-jazz-platforming"]
---

假设在一个专门用于排查技术问题的独立UE测试灰盒中，玩家正骑乘着像《光与影：33号远征队》中大体型坐骑Esquie那样的角色从空中飞向远处拱门；画面上虽然已经看清了目标，落点却未必能够顺利承接。这种情景仅是用于说明大体型空中导航条件的技术推演——例如远处网格体是否完成流送加载、碰撞体是否准确就位、着陆表面及空间尺寸是否足以容纳该体型的导航体积——并非报告游戏实际存在的故障。

2025 年 3 月 27 日，Epic 在 Unreal Engine 网站刊出与 Sandfall Interactive 联合创始人、主程序 Tom Guillermin 的单页问答，从故事背景一路聊到官方渠道答疑，涉及视觉品质、团队规模与 UE5 工具应用，其中对探索与战斗两套系统的拆解恰好点明了这道工程边界；文中提到的“核心团队”按其发售前口径理解，不能用来折算所有外部协作人员的人均产量。 [原访全文](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33)

<span id="一项能力谁能亲手改到满意" aria-hidden="true"></span>

## 从战斗演出看职责边界：谁决定状态，谁调整表现

远征队进入陌生大陆寻找打破绘母诅咒的道路时，玩法在两种状态之间切换：战斗阶段将回合制指令与实时闪避、招架交织在一起，程序需要把当前攻击双方与镜头对准；大地图探索阶段则要求程序在坐骑飞抵的区域及时准备好可落脚的地面。Guillermin 在采访中围绕这两种游玩状态梳理了团队的工程决策。

项目早期由创意总监 Guillaume Broche 与 Guillermin 两人共同在蓝图里编写玩法逻辑，随后 Guillermin 曾有一段时间作为团队唯一的程序员独自推进开发。回顾蓝图工作流时，他既肯定了非程序岗位能够自己上手尝试修改，也指出了由此带来的生产与代码审查代价。 [原访，选择引擎与团队规模两问](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=What%20was%20your%20experience%20like%20when%20evaluating%20which%20engine)把这套经验放到另一个小团队里考察，可以落在一个具体的日常修改上：当设计师想调整某个技能的起跳与落地节奏时，哪些部分能在当天独立完成，哪些改动必须排队交给程序？

Sandfall Interactive 的做法是用 Sequencer 把技能制作成短演出，在运行时动态绑定当前交战的角色。 [原访，战斗镜头问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=The%20combat%20features%20a%20cinematic%20camera)由于一名敌人可能从不同起点扑向我方角色，演出序列需要暴露部分属性，通过专门的轨道打关键帧以适应运行时变化。这一分工划清了双方的职责：演出制作者掌控动作如何展开，战斗系统负责判定此刻由谁攻向谁。在版本评审时，团队可以把同一招放进两种不同站位中测试——如果镜头运镜很流畅，角色的落点却始终回到最初制作时的固定坐标，就说明演出里依然残留着写死的场景假设。

<span id="从空中看见加载进来能够落脚" aria-hidden="true"></span>

## 飞向地面时的三道关卡：远景代理、实体加载与坐骑导航

回到大地图探索，玩家骑着 Esquie 靠近地面时，“远景可见”“素材加载完成”与“坐骑能够降落”是三项相互独立的条件。Guillermin 介绍，团队调整了 World Partition 的网格尺寸与加载范围，技术美术则为大地图配置了 HLOD；同时，体型更大的 Esquie 使用一套独立的导航网格，而从空中平稳过渡到地面，还需要借助团队自制工具生成并微调专属的碰撞形状。 [原访，World Map 问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=The%20fact%20that%20players%20can%20explore%20the%20World%20Map)

这几项配置在验收时各自对应不同的检查标准：

* **代理替换状态：** HLOD 可以在原始高模资产尚未加载时用远景代理显示地貌，因此玩家看见远处的拱门，并不能单独证明拱门周围的实体碰撞已经就绪。
* **碰撞就绪时刻：** 即使地面模型与物理碰撞已经流送进内存，某些高度或宽度有限的窄洞口能让步行角色顺利钻过，却未必容得下体型庞大的坐骑。
* **导航数据匹配：** 当实机测试出现“飞得过去却落不下来”的问题时，不能仅靠画面截图下结论，而需要逐项排查远景代理与原始资产的交接、实体碰撞生效的时间点，以及对应坐骑体型的导航数据。 [Epic 的 HLOD 说明](https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine) · [Epic 的导航网格设置](https://dev.epicgames.com/documentation/unreal-engine/navigation-mesh-settings-in-the-unreal-engine-project-settings)

需要留意的是，Guillermin 在这次访谈中并未公开大地图具体的网格尺寸、加载距离、内存占用数据或完整的着陆判定算法。 [原访，Esquie 的飞行与着陆](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=a%20secondary%20NavMesh)采访内容明确提及了专用 NavMesh 与可定制碰撞形状用于处理空中到地面的降落过渡，但没有说明游戏是否以及如何用二维地面导航网格去规划三维空间里的飞行路径。

<span id="音乐切换也有谁决定谁执行的问题" aria-hidden="true"></span>

## 音频切换的同构逻辑：上层触发情境，底层自管节拍

“谁做决策、谁管执行”的边界不仅出现在战斗镜头与坐骑落地中，也体现在音频系统的架构里。Guillermin 在回答音频相关问题时把两层分工讲得很清楚：由蓝图编写的音乐管理器负责维护探索、战斗、菜单等宏观情境，具体音轨则依托共享结构的 MetaSound 预设处理片段拼接、循环与过渡。 [原访，音频系统问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=Did%20MetaSounds%20play%20a%20role)当上层触发切歌指令后，音频系统可以等待下一个节拍脉冲再执行切换，而每首曲目的脉冲信号直接读取自音频文件内嵌的标记。

这种设计为作曲与编曲留出了充足的自由度——哪怕一首配乐在播放中途变换拍号，上层程序也不必依赖一组写死的固定时间间隔去猜测音乐播到了哪里。把音频架构与前文的战斗演出并置，可以提炼出一道检验系统解耦程度的工程问题：当玩法代码发出“战斗开始”的信号后，是否还需要由它规定第几毫秒切换音乐、敌人从哪个世界坐标跳向主角？

基于原访谈内容，本文在此推导出一种可落地的检验方法（原报道未公开具体项目接口或源码）：在测试中尝试替换两项内容资产，先改变敌人的初始站位，再换入一首中途变拍的探索背景音乐。如果这两项内容替换都迫使程序修改“战斗开始”的逻辑分支，就说明内容本身的时间与空间约束已经渗入了上层状态机。

<span id="怎样在-ue-灰盒里复现一次地图看得见坐骑落不下" aria-hidden="true"></span>

## 实战排查：如何在 UE 灰盒中复现“看得见却落不下”

如果希望在自己的 Unreal Engine 项目中验证流送加载与大体型导航的耦合问题，可以搭建一个灰盒测试关卡来复现“远景可见但坐骑无法降落”的现象，逐步隔离故障来源：

1. **搭建灰盒与双代理导航：** 创建一张启用 World Partition 的小型测试地图，在远处放置一座易于辨认的拱门，并在周边布置一处宽阔平台与一处狭窄平台。分别为普通步行角色与大体型坐骑配置两套导航代理参数，使窄通道允许行人通过但限制坐骑进入；先在编辑器视图中同时开启两份导航数据，确认可行走区域的差异确实由代理体型引起，再切入支持动态流送的运行环境测试接近与着陆。 [导航网格代理半径与高度](https://dev.epicgames.com/documentation/unreal-engine/navigation-mesh-settings-in-the-unreal-engine-project-settings) · [World Partition 的代理网格](https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine)
2. **多速度测试并记录三项指标：** 沿着同一条空中接近路线，分别以慢速靠近、高速俯冲以及从拱门侧面切入三种方式测试降落。每次测试同步记录三个时间节点：画面中首次看见拱门的帧或时刻、使用与坐骑体型匹配的形状检测确认落点具备支撑且净空充足的时刻，以及落点坐标能否成功投影到坐骑专属导航数据上的时刻。
3. **对照回放与单变量调优：** 将失败录像与上述三项观测数据并排回放。如果慢速靠近能够正常降落，而高速飞入时实体碰撞迟迟未到，下一轮测试就只调整加载范围；如果两种飞行速度下都只有行人的导航查询返回成功，则应优先检查坐骑代理体型与落点几何空间的净空尺寸。每轮调试务必保留一组原始参数作为对照组，这套练习用于定位故障归属，具体的网格尺寸与阈值仍需根据实际关卡复杂度与目标硬件设备来定。
