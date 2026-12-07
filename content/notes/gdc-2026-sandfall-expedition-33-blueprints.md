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

给敌人加一招冲锋，动画师希望保留蓄力的节奏，战斗策划要在命中的那一刻开放格挡，关卡里不同站位又会改变冲锋位移。《光与影：33 号远征队》把这些变化放进设计师能直接预览的技能资产里。Sandfall 的 Tom Guillermin 和 Florian Torres 在 GDC 2026 讲了他们如何用四位内部程序员支撑内容制作，同时得到发行和外部移植等团队的支持。本文核读官方录像从 00:02 至 59:32 的英文自动转录，包含引擎升级和团队协作的问答。[官方录像与转录面板](https://www.youtube.com/watch?v=BLUbu8he0og) · [Guillermin 的开发流程回顾](https://blog.playstation.com/2026/03/11/how-the-clair-obscur-expedition-33-dev-process-powered-creative-design-freedom/)

## 技能时间线标出生效点，技能蓝图决定效果

技能资产有共同的执行入口。许多技能启动一段 Level Sequence，由关键帧调用技能自己的效果逻辑。报告展示的标记射击会根据快速反应输入结果计算伤害，再施加标记。角色绑定可以指向战斗场景里已经存在的角色，因此动画、镜头和效果可在同一条时间线上预览。近战位移也有一处值得留意：脚本设置起终点，曲线提供从 0 到 1 的进度。敌人站得远近不同时，角色移动速度可以改变，而玩家练熟的躲闪或格挡时机仍然一致。这个方案适合作者能管住动作距离和时长的回合场景。若测试录像里长距离冲锋像瞬移，应先给超出区间的站位另配动作，而非直接缩短命中前的反应时间。[28:34，技能的公共入口](https://www.youtube.com/watch?v=BLUbu8he0og&t=1714s) · [30:19，序列与现有角色绑定](https://www.youtube.com/watch?v=BLUbu8he0og&t=1819s) · [33:02，移动距离与命中时机](https://www.youtube.com/watch?v=BLUbu8he0og&t=1982s)

## 开放创作权限后，错误也要找得到

团队把任务、队伍和物品查询封装为策划能读懂的节点，对常用的异步等待也提供入口。资料校验既检查数据资产，也检查关卡中的实际实例。两位讲者还说，他们从日志改成屏幕文字，最终给关键错误加了阻断弹窗，因为屏幕上同时出现很多诊断时，新出的问题仍会被淹没。以回合 Buff 为例，若两个效果都直接覆盖同一属性，先到期的那个无法安全地还原旧值。团队要求系统记住修改并能按来源移除。自己做试验时，可以让两个持续时间不同的 Buff 先后生效，按相反顺序撤销，再核对回合结束和被清除两条路径是否恢复到同样的结果。[17:20，策划可以直接调用的 API](https://www.youtube.com/watch?v=BLUbu8he0og&t=1040s) · [21:25，验证实例](https://www.youtube.com/watch?v=BLUbu8he0og&t=1285s) · [23:30，关键错误怎样送到眼前](https://www.youtube.com/watch?v=BLUbu8he0og&t=1410s) · [35:25，Buff 怎样撤销修改](https://www.youtube.com/watch?v=BLUbu8he0og&t=2125s)

## 大地图先复用已有玩法，把工程时间花在新问题上

大地图沿用普通关卡的战斗、对话、战利品与过场工具，移动形态主要改相机、物理参数和可用动作。坐骑能飞以后，团队要回答的是哪里能安全落地。演讲中的做法是为坐骑单独生成导航网格，利用大体型的边缘留白配合向下查询，检查附近有没有合适的落点。边缘案例用触发体积修正，世界分区则让相关数据随区域流送。这个例子可以和技能原型对照着看。可供内容人员反复使用的规则由程序维护，同时允许设计师用现成工具为少数特例补条件，开发效率才不会靠手填整张地图维持。讲者也提到完整打包原来约两小时半，构建机群把它降到约 50 分钟。编辑器里改得快，仍得给打包后的验证留下时间。[13:15，完整打包用时](https://www.youtube.com/watch?v=BLUbu8he0og&t=795s) · [38:13，大地图复用的系统](https://www.youtube.com/watch?v=BLUbu8he0og&t=2293s) · [43:07，导航网格怎样参与落地判定](https://www.youtube.com/watch?v=BLUbu8he0og&t=2587s) · [52:26，问答中的引擎升级分支](https://www.youtube.com/watch?v=BLUbu8he0og&t=3146s)
