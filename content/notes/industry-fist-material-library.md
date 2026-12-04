---
title: "《暗影火炬城》怎样让不同的管道看起来属于同一座城？"
subtitle: "从张弢谈到的 UE4 分层材质入手，用三件道具拆开“共用一种金属”和“重复同一张表面”。"
kind: "开发者访谈"
group: "Unreal Engine · 钛核网络"
year: "2021"
categories: ["industry","engine"]
sourceAuthors: ["Brian Crecente"]
interviewees: ["张弢"]
keywords: "暗影火炬城 FIST 钛核 分层材质 材质函数 纹理遮罩 柴油朋克 UE4"
status: "开发者问答中的材质案例研读"
sources: [{"label":"Epic Games · 张弢回答如何为多样环境制作材质","url":"https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh","interview":{"format":"公开文字访谈","guest":"张弢"}}]
---

《暗影火炬城》是一部横向动作探索游戏。镜头通常同时看得见角色脚下的路、后面的建筑和前景管道。场景里的物体类型很多，同一件设施还会出现在不同街区和光照下。Epic 采访钛核网络的张弢时问到美术如何在 UE4 中组织这批表面。本篇用一个虚构的厂房走廊还原他说到的共用材质与遮罩分工。

## 先问这三件东西共用了什么

旧厂房里的管道、电梯门和维修台都可以露出金属。如果每件都从空白纹理画起，三位制作者可能画出三种完全不同的金属反光。张弢在访谈中介绍，钛核网络在 UE4 里用材质函数组织金属、织物、木材、玻璃等表面，再用较小的纹理遮罩，让很多场景物件从这些材料中混合出各自的外观。共用的是表面规则，每个物件仍能决定哪里露底、哪里覆盖。[张弢关于纹理库和分层材质的回答](https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh)

## 哪些修改应该传给整条街？

雨后整片厂房都需要一点湿润的反光，可以改共用的金属粗糙度；若只是维修台的把手被常年摸亮，就该让这件道具用自己的遮罩或参数处理。两种改动都能加一点光，波及的范围却不同。调整整个材料库后，要到不同光照和尺度下走一遍，确认远处的水管有没有跟着抢镜。

实际评审可以把两项检查分别交给不同角色。让负责街区的同事看三件物品在同一镜头里是否像来自同一生产环境，再让制作道具的人指出各自哪里露出底下的金属。如果二者都成立，共用表面的范围大致合适。这样改材料库时，也知道哪些局部磨损值得保留。

## 用一个相同的镜头验收三份遮罩

在 UE 测试关中并排放三份相同的基础网格，给它们一组共用材质和三张不同的简易遮罩；分别把边缘、把手和低处设成露底区。先锁定光源与曝光，截下玩家游玩距离的画面，再改变共享材质的一个参数。比较三件物体能否同时保持相同的材质身份，又有容易辨认的使用痕迹。这个练习由本站设计。访谈讲了资产怎样被组织，实际 GPU 成本还要看自己的材质编译结果和目标设备。
