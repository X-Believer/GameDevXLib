---
title: "切换装备动画被打断时，HUD 究竟该显示旧装备还是新装备？"
subtitle: "把输入锁定、动画通知、装备状态提交与混出收尾放到同一条时间线上。"
kind: "课程对读"
group: "FPSMultiplayer · 动画与装备"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Montage Notify BlendingOut 装备切换 HUD 动画打断 输入"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"选择下一项并播放本地或远端动画","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110"},{"label":"动画通知触发装备变化","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139"},{"label":"混出时更新 HUD","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203"},{"label":"切换附件和当前对象","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

玩家按下切换键的那一刻，第一人称换装动画已经启动，但新装备未必已经真正交到角色手上。在这个过渡窗口里，准星、弹药与图标等 HUD 元素该如何跟着更新，当前装备指针何时落定，以及哪些后续输入应当被放行，都需要一条清晰的时间线。一旦另一段动画中途抢占动作，原本顺畅的换装流程就可能卡在半途。

在 FPSMultiplayer 这一第一人称射击课程工程中，对应章节围绕装备切换展开：玩家输入负责发起换装，角色动画负责呈现抬手与换物动作，装备组件则必须挑出明确时机更新当前装备，再由客户端 HUD 根据实际当前装备决定图标与计数。

<span id="三个时刻分别做了什么" aria-hidden="true"></span>
## 换装三个阶段如何分工，又为何会在中断时出现分歧？

一套典型的换装流程通常拆成启动、通知换装与混出收尾三个阶段。启动阶段会先挑出下一个槽位，把当前对象和目标对象都标记为 Cycling，再结合本地控制情况选用第一人称或第三人称蒙太奇。等到动画通知抵达时，代码才会按索引调用 EquipWeapon，由实际切换辅助函数卸下旧对象、更新当前指针并挂上新对象。走到混出回调时，逻辑解除监听，让当前对象回到空闲状态，同时刷新准星、计数与图标。[选择下一项并播放本地或远端动画](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [动画通知触发装备变化](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139) [混出时更新 HUD](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203) [切换附件和当前对象](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459)

问题在于，混出回调签名里虽然带有 bInterrupted，但当前实现并没有根据它走不同的恢复分支。如果切换动作在换装通知触发前被打断，和在换装通知触发后被打断，最终留下的当前装备指针可能截然不同。排查时不能光看动画有没有播完就断定换装已经提交，而是要同时核对角色手上实际挂着什么，以及先前被设为 Cycling 的那两个对象各自落在了什么最终状态。[选择下一项并播放本地或远端动画](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [混出时更新 HUD](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203)

<span id="在通知前后各打断一次" aria-hidden="true"></span>
## 假设从槽 A 切向槽 B 中途被打断，该如何验证与收口？

设想一种假设场景：玩家正准备从槽 A 换到槽 B，另一段动作恰好把切换打断。如果换装通知尚未发出，当前指针可能仍停留在旧对象上；如果通知已经发出，手部挂件与组件状态可能都已经发生了变化。核查这类情况时，建议优先打印组件认定的当前装备是哪一个，随后再对照动画表现、准星与弹药计数如何跟进，避免单凭不同动画视角下的画面差异误判提交时机。

若要系统验证恢复行为，测试记录至少应涵盖切换请求编号、旧槽位、新槽位、是否收到通知、打断标志以及当前装备。可按先在通知前打断、再在通知后打断的顺序各测一次，随后立刻尝试再次切换，并明确两种情况下应当取消还是保留新装备。借此才能把真正决定状态提交的步骤，同只负责画面收尾的步骤区分开来。

<span id="对读位置" aria-hidden="true"></span>
## 源码与课程对照位置

本篇对照的源码固定在 Shuyang Xing 的个人学习提交 eb646e5。课程字幕定位方面，第 06 章第 005 节 10:18 涉及切换状态，第 007 节 08:11 涉及通知与混出，第 008 节 08:40 涉及储备显示。
