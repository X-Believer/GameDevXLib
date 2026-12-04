---
sourceAuthors: ["Glenn Fiedler"]
title: "远端角色为什么故意显示过去的位置？"
subtitle: "用 Glenn Fiedler 的刚体快照实验拆开抖动、插值误差与输入延迟。"
kind: "文章精读"
group: "Glenn Fiedler"
categories: ["authors","engine"]
keywords: "snapshot interpolation 快照插值 抖动 Hermite slerp 网络 延迟"
status: "原文精读"
related: ["gas-5","gdc-2015"]
sources: [{"label":"Gaffer On Games · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"}]
---

看一眼同一场联机比赛的两个视角。本地玩家按键后希望立刻移动，远端角色的画面则要用网络收到的位置来重建。本文只追远端这一条路径，从服务器定时发送状态，到接收端决定屏幕此刻应画在哪里。

看一眼同一场联机比赛的两个视角。本地玩家按键后希望立刻移动，远端角色的画面则要用网络收到的位置来重建。本文只追远端这一条路径，从服务器定时发送状态，到接收端决定屏幕此刻应画在哪里。

## 为什么高频发送仍会停顿

设服务器每 100 ms 发送一次状态，客户端分别在 30、158、213 ms 收到三个包。这是一个教学用时间序列。直接按到达时刻更新画面，第一次姿势保持 128 ms，第二次只保持 55 ms；服务器端的均匀节奏已经在接收端变形。可以在本地维护稍靠后的播放时钟，在两个已知服务器样本之间重建屏幕位置。

Fiedler 用大量运动立方体展示了这个问题。他逐项比较接收即显示、降低发送频率、缓存后线性插值、带速度的 Hermite 位置插值，以及真实丢包下的外推。数据包可以晚到，渲染循环仍要准时给出画面。[原文及可分别播放的对照演示](https://gafferongames.com/post/snapshot_interpolation/)

## 一次圆周运动就能看出算法的代价

想象挂件绕角色旋转。两帧都落在圆周上，线性插值却走两端之间的弦，挂件会暂时靠近圆心。提高发送频率能缩短弦；传递端点速度则多给插值器两条切线，以更大的快照换曲线质量。作者在该刚体案例上用 Hermite 处理位置，用球面插值处理旋转，后者在演示条件下已经足够。[原文 Linear Interpolation 与 Hermite Interpolation 两节](https://gafferongames.com/post/snapshot_interpolation/)

## 何时值得购买平滑度

原实验的 10 包/秒意味着连续损失两个包后，两个成功样本可能相隔约 300 ms。作者展示的 350 ms 缓冲还为抖动留出了余量。把这个数直接用于本地开火输入会改变玩家手感；它衡量的对象是接收端过去状态的显示。外推可缩短等待，但发生碰撞时，上一帧的切向速度通常猜不中下一帧的约束。[原文 Handling Real World Conditions](https://gafferongames.com/post/snapshot_interpolation/)

## 在 UE 里怎样检验

只选一个远端表现用物体，构造匀速、转弯、碰撞三段路径。先固定发送频率，再分别改缓冲长度与插值方式。每组同时记录缓冲耗尽帧数、画面与权威位置的时间差、每秒字节数。指标要放在同一张表上，否则多等 200 ms 换来的顺滑容易被误报为全面改善。与第 5 道 GAS 题对照：本地按键到第一帧反馈应另设计时器。这是待验证的练习。
