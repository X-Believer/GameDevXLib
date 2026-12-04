---
title: "切换装备的动画被打断，HUD 应显示旧装备还是新装备？"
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

刚按切换键时，第一人称动画已经开始，但新装备可能还没有到手。这个间隔里，屏幕图标、当前装备和可接受的输入需要明确的更新顺序，尤其当另一段动画把当前动作打断时。

FPSMultiplayer 是第一人称射击课程工程。这一章追踪玩家把一件装备换成另一件时的过渡。输入会发起切换，动画会演出抬手和换物，组件则需要选定一个具体时刻更新当前装备。客户端 HUD 应沿实际当前装备决定图标与计数。

## 三个时刻分别做了什么？

开始时选择下一槽位，把当前与目标对象都标为 Cycling，再根据本地控制情况选择第一或第三人称蒙太奇。动画通知到达时才根据索引执行 EquipWeapon；实际切换辅助函数会脱下旧对象、更新当前指针并附上新对象。到混出回调时，代码解除监听，让当前对象回到空闲状态并刷新准星、计数和图标。[选择下一项并播放本地或远端动画](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [动画通知触发装备变化](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L131-L139) [混出时更新 HUD](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203) [切换附件和当前对象](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L433-L459)

混出函数签名里有 bInterrupted，当前实现没有依据它选择恢复分支。若动作在换装通知前中断，与通知后中断，当前指针可能完全不同。既要检查手上画了什么，也要检查之前被设为 Cycling 的两个对象是否都有合理的最终状态。不能只从“动画播放结束”推断提交已经完成。[选择下一项并播放本地或远端动画](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L110) [混出时更新 HUD](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L186-L203)

想象玩家从槽 A 换到槽 B，另一段动作恰好打断切换。若通知还没发出，旧对象可能仍在当前指针上；若通知已经发出，手部挂件和组件状态可能已经变了。排查时先打印组件哪一个对象才是当前装备，再核对动画、准星和弹药如何跟进，以免因为动画视角不同误判提交点。

## 在通知前后各打断一次

测试记录至少包括切换请求编号、旧槽位、新槽位、是否收到通知、打断标志和当前装备。先在通知前打断，再在通知后打断；随后立即尝试重新切换。明确两种情况下应该取消还是保留新装备，才能决定哪些步骤应由状态提交负责，哪些只负责画面收尾。

## 对读位置

课程字幕定位到第 06 章第 005 节 10:18 的切换状态、第 007 节 08:11 的通知与混出、第 008 节 08:40 的储备显示。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
