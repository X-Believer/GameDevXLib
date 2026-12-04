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

**采访出处**　2025 年 3 月 27 日，Epic 在 Unreal Engine 网站刊出与 Sandfall Interactive 联合创始人、主程序 Tom Guillermin 的单页问答。本文通读从游戏故事到最后的官方渠道问答。主持方问及视觉品质、团队规模及 UE5 工具，项目做法由 Guillermin 回答。文中的“核心团队”按他在发售前所用的口径理解，无法用来计算所有协作人员的人均产量。[原访全文](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33)

## 一项能力，谁能亲手改到满意

远征队进入陌生大陆，沿地图寻找能打破绘母诅咒的道路。踏入战斗后，回合制选招和实时闪避、招架在同一场交锋中交替。两种场景给程序不同的任务：战斗系统需要把本次攻击双方与镜头对起来，探索系统需要在坐骑能飞到的地方及时准备可落脚的地面。报道中的两组工程实践沿着这两种游玩状态展开。

最初两人做项目时，创意总监 Guillaume Broche 和 Guillermin 在蓝图里共同编辑玩法逻辑。Guillermin 后来有一段时间是团队唯一的程序员。他回顾蓝图工作流时，既提到其他岗位可以自己尝试改动，也提到生产和审查上的代价。对另一个小团队，更值得考查的是一次具体的修改。设计师要调一次技能的起跳与落地，哪些工作可以当天独立完成，哪些改动还得排程序的队？[原访，选择引擎与团队规模两问](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=What%20was%20your%20experience%20like%20when%20evaluating%20which%20engine)

他们用 Sequencer 把技能制成短演出，播放时动态绑定本场战斗的角色。一个敌人可能从不同起点跳向我方角色，因此有些属性需要暴露给 Sequencer，通过专门的轨道打关键帧。这个例子可以帮助划分职责。演出者能控制动作如何展开，战斗系统则掌握此刻是谁攻向谁。评审时可以把同一招分别放进两种站位。假如镜头很好看，落点却总回到第一次制作时的位置，就找到了一个仍然写死的场景假设。[原访，战斗镜头问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=The%20combat%20features%20a%20cinematic%20camera)

## 从空中看见、加载进来、能够落脚

玩家骑着 Esquie 靠近地面时，远景可见、素材已加载和坐骑能落脚是三道不同的条件。Guillermin 说，团队调过 World Partition 的网格尺寸和加载范围，技术美术则为这张地图配置了 HLOD。体型更大的 Esquie 用另一套导航网格，从空中落到地面还需要团队自制工具处理可以生成、可以调整的碰撞形状。 [原访，World Map 问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=The%20fact%20that%20players%20can%20explore%20the%20World%20Map)

这几项工作有不同的验收办法。HLOD 可以在原始内容未加载时，用代理表示远处景物。于是玩家看得见远处的拱门，并不能单独证明拱门附近的实体碰撞已经就绪。即使地面已经加载，能让步行人物钻过的洞口，也未必容得下坐骑。实机发现“飞过去却落不下”时，可以逐项观察代理与原资产交接、实体碰撞可用时刻、对应体型的导航数据。仅凭画面截图，很难分清是哪一项导致故障。[Epic 的 HLOD 说明](https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine) · [Epic 的导航网格设置](https://dev.epicgames.com/documentation/unreal-engine/navigation-mesh-settings-in-the-unreal-engine-project-settings)

受访者没有公布这张地图的网格尺寸、加载距离、内存数字或完整落地算法。特别值得保留这条边界。访谈写了专用 NavMesh 和可定制的碰撞形状，没有说用二维的地面导航网格规划三维飞行路径。[原访，Esquie 的飞行与着陆](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=a%20secondary%20NavMesh)

## 音乐切换也有“谁决定、谁执行”的问题

在谈音频的一问里，Guillermin 把两层工作讲得很具体。蓝图音乐管理器维护探索、战斗、菜单等情境，音轨则用共享结构的 MetaSound 预设处理片段、循环与过渡。触发切换后可以等到下一个脉冲，各曲目的脉冲来自音频文件里的标记。这给编曲留下了空间，即使一首曲子中途换拍，程序也不用拿一组固定间隔去猜音乐走到了哪儿。[原访，音频系统问答](https://www.unrealengine.com/developer-interviews/inside-the-development-journey-of-clair-obscur-expedition-33#:~:text=Did%20MetaSounds%20play%20a%20role)

把这个做法和战斗镜头放在一起，就能问出一道工程面试题。玩法代码通知“战斗开始”以后，是否也应该规定第几毫秒换曲、敌人从哪个点跳向主角？一种可检验的划分方式是替换素材。换掉敌人站位，再换一首中途变拍的探索曲。如果两项替换都要修改战斗开始的分支，说明内容自己的时间和空间约束已经渗进了上层逻辑。这里是本文的架构推导，原访没有给出项目接口或源码。

## 怎样在 UE 灰盒里复现一次“地图看得见，坐骑落不下”？

搭一张启用 World Partition 的小地图，放一个远处能辨认的拱门、一处宽平台和一处窄平台。为行人与大体型坐骑配置不同的导航代理，使窄通道可供行人通过而限制坐骑。先在编辑器显示两份导航数据，确认差别确实来自体型，再在可流送的运行环境中测接近和着陆。[导航网格代理半径与高度](https://dev.epicgames.com/documentation/unreal-engine/navigation-mesh-settings-in-the-unreal-engine-project-settings) · [World Partition 的代理网格](https://dev.epicgames.com/documentation/unreal-engine/world-partition-hierarchical-level-of-detail-in-unreal-engine)

使用同一条接近路线，分别慢速靠近、快速飞近，再从拱门侧面落下。每次记录三个观察结果。标记首次看见拱门的画面或时间，首次用与坐骑体型一致的形状检测确认落点有支撑且有足够净空的时刻，以及落点能否投影到坐骑对应的导航数据上。把一次失败的录像和这三个观察并排回放。若慢行通过而快速进入时实体迟到，下一轮只改加载范围。若两种速度下都只有行人的导航查询成功，则先查坐骑体型与落点几何。每轮保留一组原参数作为对照。这个练习用于分辨故障来源，尺寸和阈值应由你的关卡与目标设备决定。
