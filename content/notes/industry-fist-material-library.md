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

## 先问这三件东西共用了什么

旧厂房里的管道、电梯门和维修台都可以露出金属。如果每件都从空白纹理画起，三位制作者可能画出三种完全不同的金属反光。张弢在访谈中介绍，钛核网络在 UE4 里用材质函数组织金属、织物、木材、玻璃等表面，再用较小的纹理遮罩，让很多场景物件从这些材料中混合出各自的外观。共用的是表面规则，每个物件仍能决定哪里露底、哪里覆盖。[张弢关于纹理库和分层材质的回答](https://www.unrealengine.com/developer-interviews/f-i-s-t-forged-in-shadow-torch-is-a-critically-praised-anthropomorphic-dieselpunk-metroidvania-game?lang=zh)

## 哪些修改应该传给整条街？

设想美术总监希望雨后的厂房整体降低金属粗糙度。若决定写在共用函数里，一处调整就会影响多个资产；若只是维修台被磨亮，则应该落在这件道具自己的遮罩或参数里。前者节省批量修改，后者保护场景中的局部故事。共享面过大时也有代价：改好英雄道具的一层高光，可能顺带让远处的水管也抢镜。因此一次全局调整后要看几个尺度与光照都不同的实例。

## 用一个相同的镜头验收三份遮罩

在 UE 测试关中并排放三份相同的基础网格，给它们一组共用材质和三张不同的简易遮罩；分别把边缘、把手和低处设成露底区。先锁定光源与曝光，截下玩家游玩距离的画面，再改变共享材质的一个参数。比较三件物体能否同时保持相同的材质身份，又有容易辨认的使用痕迹。这个练习由本站设计。访谈讲了资产怎样被组织，实际 GPU 成本还要看自己的材质编译结果和目标设备。
