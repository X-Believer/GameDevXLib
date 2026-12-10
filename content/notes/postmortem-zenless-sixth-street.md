---
title: "《绝区零》六分街的早期灰盒，为什么让街角小店像座体育馆？"
subtitle: "跟着参与早期原型的关卡设计师，把街区的三个尺度量出来：角色跑多快、玩家看多远，以及两次办事要走多久。"
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry","design"]
sourceAuthors: ["liuxinyan0227"]
keywords: "绝区零 六分街 早期原型 关卡灰盒 枢纽 空间尺度 角色相机控制 3C"
status: "开发成员复盘专题研读"
sources: [{"label":"Game Developer 获授权刊发 · Functions、The Metrics Issue、The Art Accident","url":"https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-"},{"label":"作者发布的原稿","url":"https://medium.com/@liuxinyan0227/level-design-postmortem-sixth-street-zenless-zone-zero-56cfde7b497e"}]
---

<span id="一条街也是一张主菜单" aria-hidden="true"></span>

## 把主菜单铺成一条生活街区

在《绝区零》从首个可玩演示推进到测试初期的阶段，作者负责早期六分街的设计工作。对这片位于录像店周边的街区而言，它不仅要承担角色日常生活的空间职能，还要作为玩家进入游戏各项功能的起点。

为了理顺空间与功能的衔接，作者先向系统设计同事收集各类功能入口，随后借助气泡图来推演各个节点之间的距离、先后顺序与可视关系。如果在日常流程中两家店经常被接连使用，玩家在离开第一家店时就应该能直接看到第二家店的所在；如果行进路径上会碰到剧情人物，设计时也需要为这些偶遇预留出合适的驻足空间。[早期关卡设计者的复盘](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

<span id="同一套角色镜头和操控换到街区会发生什么" aria-hidden="true"></span>

## 战斗比例搬进日常街道后的尺度错位

在战斗场景中，玩家处于高速移动状态，视线总是紧紧跟随着场上的威胁。然而，当开发团队把完全相同的尺寸标准直接套用到六分街时，问题随之浮现：玩家走到店门口时会放慢脚步甚至停下来，此时店门、天花板以及身边的角色，都会立刻被玩家拿来与现实生活中的日常尺寸作比较。

这种参照系的切换，让早期灰盒阶段的街角小店在感官上显得像座空旷的体育馆。为了消除这种违和感，开发团队后来专门针对六分街重新调整了角色、镜头与操控参数。[尺度调整及后续改版](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

<span id="把两种失败量给自己看" aria-hidden="true"></span>

## 区分导航成本与参照物错位的测试设想

针对这类空间尺度与动线问题，在灰盒阶段可以设置入口、柜台和下一家店这三处目标进行分步验证：

1. **测量导航成本**：先开启任务提示，引导玩家连续办理两项事务，记录其从离开当前柜台到视线捕捉到下一处入口所耗费的时间。
2. **排查参照物错位**：随后关闭所有任务提示，让玩家在店门口静止停留十秒，直接指出画面中哪件物体相对于角色显得比例异常。

这两项测试各自对应着不同的问题维度。如果跑图路线本身十分顺畅，但门把手却大得像个篮球，那么一味缩短商店之间的距离只会治标不治本，解决掉根本不存在的导航难题，却放过了真正的比例失调。
