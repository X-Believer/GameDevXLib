---
title: "《光与影：33 号远征队》怎样让策划自己做出一招新技能？"
subtitle: "从动作生效帧、Buff 生命周期到世界地图，拆解 Sandfall 怎样用 UE 的原生工具把制作和排查交给内容团队。"
year: "2026"
kind: "GDC 精读"
group: "GDC 2026"
categories: ["gdc","design","engine"]
speakers: ["Tom Guillermin","Florian Torres"]
keywords: ["光与影：33 号远征队","Clair Obscur","Unreal Engine","蓝图","Sequencer","技能","数据验证","导航网格"]
status: "全场转录精读"
sources: [{"label":"GDC 官方录像与站内转录","url":"https://www.youtube.com/watch?v=BLUbu8he0og"},{"label":"GDC 2026 · 场次与讲者","url":"https://schedule.gdconf.com/speaker/torres-florian/80854"},{"label":"Tom Guillermin · 开发流程回顾","url":"https://blog.playstation.com/2026/03/11/how-the-clair-obscur-expedition-33-dev-process-powered-creative-design-freedom/"}]
related: ["tga-2025-clair-obscur-expedition-33","gdc-2021-alpha-point","gdc-2024-johanas-hifi-rush-rhythm"]
---

在制作敌人冲锋这类技能时，各岗位的诉求往往交织在一起：动画师希望保留清晰的蓄力节奏，战斗策划需要在命中瞬间开启格挡窗口，而不同关卡的站位距离又会影响角色的冲锋位移。《光与影：33 号远征队》把这些易变项统一收拢到一份支持直接预览的技能资产中，让策划能够独立完成配置与调试。在 GDC 2026 的分享中，Sandfall 的 Tom Guillermin 和 Florian Torres 介绍了他们如何凭借四位内部程序员支撑起整套内容生产，并在此过程中获得了发行方与外部移植等团队的协助。本文通过核读该演讲官方录像从 00:02 至 59:32 的英文自动转录（涵盖引擎升级与团队协作问答），拆解这套低门槛生产管线的底层做法。 [官方录像与转录面板](https://www.youtube.com/watch?v=BLUbu8he0og) · [Guillermin 的开发流程回顾](https://blog.playstation.com/2026/03/11/how-the-clair-obscur-expedition-33-dev-process-powered-creative-design-freedom/) · [52:26，问答中的引擎升级分支](https://www.youtube.com/watch?v=BLUbu8he0og&t=3146s)

<span id="技能时间线标出生效点技能蓝图决定效果" aria-hidden="true"></span>

## 用技能时间线锁定命中节奏，把效果算式留给蓝图

要让不同职能的修改互不打架，首先要统一技能的执行入口。在项目实践中，许多技能都会先启动一段 Level Sequence，再由时间线上的关键帧去调用技能自身的效果逻辑。以演讲展示的标记射击为例，技能会根据玩家在快速反应输入中的表现来计算伤害数值，并在随后为目标施加标记。为了所见即所得，系统允许动态绑定指向战斗场景里已经存在的角色，使得动画演出、镜头切换与特效反馈能在同一条时间线上同步预览。 [28:34，技能的公共入口](https://www.youtube.com/watch?v=BLUbu8he0og&t=1714s) · [30:19，序列与现有角色绑定](https://www.youtube.com/watch?v=BLUbu8he0og&t=1819s)

针对站位变化带来的近战位移问题，团队采取了“距离可变、节奏固定”的处理方式：由脚本设定移动的起点与终点，再通过曲线输出从 0 到 1 的归一化进度。这样一来，当敌人身处不同远近位置时，角色的移动速度会随之调整，但玩家已经练熟的躲闪或格挡判定时机依然保持一致。不过，这种方法更适合制作方能够控制动作距离与时长的回合制场景；如果在测试录像中发现长距离冲锋的位移速度快得像瞬移，更好的做法是优先为超出常规区间的站位单独配备新动作，而不是直接压缩命中前的反应时间。 [33:02，移动距离与命中时机](https://www.youtube.com/watch?v=BLUbu8he0og&t=1982s)

<span id="开放创作权限后错误也要找得到" aria-hidden="true"></span>

## 开放创作权限的同时，建立防呆校验与可逆状态

当内容人员获得更高的自制权限后，系统必须把底层复杂性封装起来，并把报错推到台前。团队将任务状态、队伍构成和物品查询包装成策划容易理解的节点，同时为高频出现的异步等待操作提供了直接的接入点。在防错层面，资料校验不仅扫描静态的数据资产，还会检查实际摆放在关卡里的实例。两位讲者分享了报错提示的演进过程：他们最初只依赖日志记录，后来改为在屏幕上显示诊断文字，最终还是为关键错误加上了阻断弹窗——因为当屏幕同时刷出大量诊断信息时，新冒出来的问题依然容易被淹没。 [17:20，策划可以直接调用的 API](https://www.youtube.com/watch?v=BLUbu8he0og&t=1040s) · [21:25，验证实例](https://www.youtube.com/watch?v=BLUbu8he0og&t=1285s) · [23:30，关键错误怎样送到眼前](https://www.youtube.com/watch?v=BLUbu8he0og&t=1410s)

战斗数值的叠加逻辑同样考验底层设计的严谨度。以回合制 Buff 为例，如果两个增益或减益效果都直接覆盖修改同一个基础属性，那么先到期的那个效果就无法安全地把属性还原为旧值。为此，团队要求系统完整记录每一次属性修改，并支持按具体来源精准移除。如果开发者想在自己的原型中验证类似机制，不妨让两个持续时间不同的 Buff 先后生效，随后按相反的顺序将它们撤销，借此核对“回合自然结束”与“被技能主动清除”这两条路径最终是否能恢复到完全一致的数值结果。 [35:25，Buff 怎样撤销修改](https://www.youtube.com/watch?v=BLUbu8he0og&t=2125s)

<span id="大地图先复用已有玩法把工程时间花在新问题上" aria-hidden="true"></span>

## 复用成熟管线承接常规玩法，把工程算力留给新机制

让策划高效产出的另一条经验，是避免为新场景重复造轮子。该作的大地图直接沿用了普通关卡中的战斗、对话、战利品掉落与过场过渡工具，角色切换移动形态时，主要调整的只是相机参数、物理规则与可用动作集。 [38:13，大地图复用的系统](https://www.youtube.com/watch?v=BLUbu8he0og&t=2293s)真正需要程序员集中攻克的，是坐骑解锁飞行能力后“哪里才算安全落点”这一新问题。演讲披露的解法是为体型较大的坐骑单独生成一套导航网格，利用网格边缘留出的额外安全距离，再配合向下的射线查询，自动检测附近是否存在合法的着陆区域。对于少数地形复杂的边缘案例，团队交由关卡设计师使用触发体积进行手动修正，同时借助世界分区（World Partition）让相关数据随地图区域动态流送。 [43:07，导航网格怎样参与落地判定](https://www.youtube.com/watch?v=BLUbu8he0og&t=2587s)

这种分工思路与技能系统的搭建逻辑如出一辙：由程序员维护一套可供内容人员反复调用的通用规则，同时允许设计师利用现成工具为极少数特例补充条件，从而避免靠人工手填整张地图来维持开发效率。当然，编辑器里的快速迭代并不能替代最终的实机验证。讲者也在分享中提到，项目完整打包原本耗时约两小时半，引入构建机群后才将其压缩到约 50 分钟——即便如此，团队在规划制作周期时，依然得为打包后的成品验证留出充足时间。 [13:15，完整打包用时](https://www.youtube.com/watch?v=BLUbu8he0og&t=795s)
