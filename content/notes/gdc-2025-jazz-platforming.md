---
title: "同一座平台，玩家能用几种方式抵达？"
subtitle: "《Penny’s Big Breakaway》的空中摆荡、交叠路线与四分之一圆弧坡，怎样让速度留下后果，也让失手的玩家接着玩。"
kind: "GDC 精读"
group: "GDC 2025"
year: "2025"
categories: ["gdc","design"]
keywords: ["Jazz Platforming","Penny's Big Breakaway","Esteban Fajardo","Evening Star","游戏手感","动量","惯性","关卡设计","平台跳跃","固定镜头","速通","即兴"]
speakers: ["Esteban Fajardo"]
status: "作者讲稿精读"
sources: [{"label":"GDC 官方讲稿与幻灯（86 页）","url":"https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf"},{"label":"GDC Vault 场次与录像","url":"https://gdcvault.com/play/1035507/Jazz-Platforming-in-Penny-s"},{"label":"讲者作品集与教学关设计实例","url":"https://estebanfajardo.com/portfolio/"},{"label":"Epic 的 Actor Get Velocity 文档","url":"https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/Transformation/GetVelocity"}]
related: ["gdc-2025","gdc-2014-camera-mistakes","gdc-2008-portal"]
---

在 Evening Star 开发的 3D 平台游戏《Penny’s Big Breakaway》中，玩家操控 Penny 借助悠悠球在有高差的关卡里完成摆荡、弹跳与提速，并把上一段积累的动量直接带进下一段地形。 [Fajardo 的讲稿，第 3–6 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=3) 面对同一个转角，两位追求速度的玩家走出了截然不同的路线：一位先踩悠悠球弹起再接冲刺爬墙，另一位先摆上高处再骑上悠悠球蓄速，单看这段画面甚至难以分辨谁的最终用时更短。 [讲稿第 50–52 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=50) 站在关卡设计师的位置上，这种差异究竟该当作漏洞修补，还是作为技巧保留？答案取决于团队如何规划玩家练习的核心机制。

本文基于《Penny’s Big Breakaway》设计师 Esteban Fajardo 在 GDC 2025 的 86 页演讲 PDF（按 PDF 页序计，涵盖开场备注至致谢）整理而成，他本人曾参与早期空中摆荡原型的开发；文中操作分析依据讲者备注与图示路线，文末的虚幻引擎（UE）灰盒实验由本站设计。 [GDC Vault 场次](https://gdcvault.com/play/1035507/Jazz-Platforming-in-Penny-s) · [作者作品集](https://estebanfajardo.com/portfolio/) 立项之初，开发团队曾设定过一道前提条件：在镜头完全由设计师掌管、且淡化战斗与收集要素的前提下，纯粹的移动机制能否撑起整座关卡？Fajardo 借用爵士乐的三层分工来类比这一结构——物理规则负责划定角色移动的边界，动作组合的自由度留给玩家自行发挥，关卡布局则要提供一套清晰可读的视觉指引，让新手在自主探索路线时依然能看清下一个落脚点。 [创作命题与结构，第 9–18 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=9)

<span id="一次失误为什么会在下一跳才显现" aria-hidden="true"></span>
## 在惯性驱动的平台跳跃中，失误的代价往往具有延迟性。

在惯性驱动的平台跳跃中，失误的代价往往具有延迟性。玩家在助跑阶段擦碰墙壁损失的速度，可能要到下一跳未能跨过深渊时才真正显现。如果设计师只盯着死亡热图做排查，往往只会注意到那条吞噬角色的深沟，却漏掉几米外真正导致角色失速的墙面。 [讲稿第 21–36 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=21)

复盘这类跳跃失败时，本站建议先将录像停在起跳前的一帧，核对玩家预期的落点，再依次排查起跳位置、当前速度与角色朝向。若多起失误都集中在低速进入起跳点，优先尝试在助跑段强化速度变化的反馈，或者为低速玩家预留一处安全的缓冲落脚点；直接缩短沟宽虽然能拉高表面通过率，却会让熟练玩家精心保住的动量失去价值。



## 一个动作，到哪一步还留着选择
为动作保留延迟决策的空间，同样能拓宽玩法的上限。Penny 把悠悠球悬停在空中时，玩家按住按键即可进入摆荡，松开按键便会沿当时的切线方向飞出：向前平飞还是向上挑起取决于松手时机，最终能飞多远则受制于进入摆荡时的初速度，玩家甚至可以刻意多下落一段距离再松手，用下方的安全余量换取更远的抛射。如果把这一机制替换成固定距离的空中冲刺，角色固然也能越过相同的沟壑，却不再具备这层操作深度。 [讲稿第 39–47 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=39)

检验这套动作手感的有效方式是搭建一间剥离一切干扰的空房间：移除敌人、道具与计分系统，仅在空间内布置一高一低两个落点，观察玩家能否通过微调松手时机改变同一动作的落点，并在第二次尝试时有意识地复现结果。正如讲者在演讲中从空地衔接动作的纯粹乐趣一路推演至连击计分机制那样，只有当原型在空地上本身就具备值得反复打磨的操作空间时，后续引入的记分板才能真正奖励具体的技巧。 [讲稿第 48–53 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=48)

<span id="让三条路共享一小段空间" aria-hidden="true"></span>
## 三条路线共享同一转角：交叉路线的镜头与坡面设计

讲者在第 57 页展示了一处通行时间不到十秒的转角结构：新手沿着墙面行走、借支撑杆爬上高处再搭乘升降台，即可沿一条直观的主路通过；熟练玩家则可以直接切过缺口，借助坡面保留的速度跳过升降台，而角落的墙面里还隐蔽着第三条上行路线。三条路径最终在同一个出口交汇，让玩家在完成当前常规动作的同时，能顺眼瞥见下一次值得尝试的捷径入口。 [三条路线的同屏标记，第 57 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=57)

让多条路线共享同一片紧凑空间，意味着负责锁定视角的团队必须承担更高的取景适配成本。仅在讲者演示的这一小段转角布局中，团队就配置了五条镜头轨道和约十二个触发器；在验收阶段，测试人员除了按主路正向跑通外，还必须逐一验证从捷径提前切入以及从高层跌回低层时的镜头表现。在作者作品集展示的教学关卡里，当角色骑上墙面时，镜头会主动转向便于玩家判断间距的侧面视角，直到整套动作完成后才向后拉远，让玩家看清自己已经越过了长长的队伍。 [讲稿第 59–66 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=59) · [作者的教学关实例](https://estebanfajardo.com/portfolio/)



## 让速度在这里结账
当不同速度的玩家在坡道上分流时，圆弧坡面承担着“速度结算”的作用。四分之一圆弧坡将向前的水平运动导向上方，随后重力使角色的竖直速度在腾空最高点降为零；即便快慢两条路线的竖直速度归零瞬间颇为相似，两者达到的腾空高度依然不同。从第 71 页的轨迹对比图可以看到，高速路线能够直接触及上方平台，低速路线则会平稳落回下层地面——高速玩家借此兑现了上一段保住的动量，失速玩家也能从可控的位置重新起步。因此，在排查灰盒数据时，本站建议分别标出两条路径的最高点与下一次落点，仅靠单一的“当前速度”读数很容易把两种状态混为一谈。 [为什么要收拢速度差，第 67–70 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=67) · [上层奖励路线图，第 71 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=71)

<span id="玩家看得出这里值得练吗" aria-hidden="true"></span>
## 让玩家看清上限，并在 UE 灰盒中分步验证

在早期测试中，开发团队曾观察到部分试玩者只是按部就班地步行通过关卡，几乎没有尝试把动作衔接起来；直到团队向其展示高水平操作片段后，才陆续有试玩者开始主动实验进阶路线。团队在游戏正式上线前对外放出了高水平演示片段，讲者在回顾这段经历时也提到，他希望未来能尝试在游戏内加入 NPC 动作示范，或是让玩家与他人的路线残影同场竞速。以此复盘自身项目时，设计师不妨把“玩家能否顺利通关”与“玩家能否发觉自己还有进阶路线可走”拆分成两道独立的试玩测试题。 [讲稿第 75–86 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=75)



## 在 UE 灰盒里，先改镜头、坡度还是示范？
如果要在虚幻引擎灰盒中复现并排查这类多路线地形，可以按以下三个步骤推进：

1. **搭建一条能汇回主路的捷径结构。** 在第三人称灰盒关卡中布置圆弧弯坡、低层出口、上层平台以及可从上层安全跌回主路的区域，确保低速玩家能沿低层走到终点，高速玩家则能凭保留下来的动量跃上高层。每次测试前记录角色的移动组件参数，保证各轮测试从一致的速度条件起步；若弯坡采用脚本定向发射，需将进入坡道的初速度传入发射计算公式，分别验证不同初速度能否稳定产出对应的腾空高度。
2. **先锁定运动数据，再排查镜头取景。** 在入坡前、坡口以及上下两层落点分别放置触发区，自动记录测试编号、空间位置、速度向量与时间戳；当测试角色使用物理根组件或关联的移动组件时，蓝图节点 `Get Velocity` 可直接输出单位为 cm/s 的速度值。将入坡时的水平速度与腾空最高点分开统计，低速与高速路线各连续运行十次，随后专门测试角色从上层跌回低层时，玩家在落地前能否在视野内看清下一处可落脚的平台。 [Epic 的 Get Velocity 文档](https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/Transformation/GetVelocity)
3. **单独控制变量验证“玩家是否看懂”。** 先让第一组首次试玩者独立跑完一轮关卡，再向另一组首次试玩者播放一遍走上层捷径的路线残影，期间保持坡面几何、移动参数与计分规则完全一致。对比两组试玩者首次主动尝试捷径的位置、尝试人数，以及在捷径失手后能够顺利退回低层继续前进的人数；若测试样本较少，则完整保留个人操作录像与口头反馈。一旦出现“玩家看懂了路线却总差一点高度”的情况，应回头检查速度曲线；若多数人根本没注意到上层平台，则优先调整示范引导与镜头取景，确保每一项改动都对应明确的观察依据。
