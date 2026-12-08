---
title: "两次小命中连在一起，镜头该抖多重？"
subtitle: "Squirrel Eiserloh 用非线性曲线、连续噪声和构图约束，解决镜头抖动、跟随与动态分屏的问题。"
year: "2016"
kind: "GDC 精读"
group: "GDC 2016"
categories: ["gdc","design"]
speakers: ["Squirrel Eiserloh"]
keywords: ["镜头抖动","Perlin 噪声","构图","指数平滑","动态分屏","Voronoi"]
status: "讲义精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=tu-Qe66AvtY"},{"label":"Squirrel Eiserloh · 原始讲义","url":"https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf"}]
related: ["gdc-2014-camera-mistakes","gdc-2015-foddy-physics"]
---

战斗刚打响，角色先吃了一记轻击，不到半秒又被连上第二下。镜头反馈需要把局势升级的压迫感传递给玩家，同时又不能让画面晃得连下一招从哪边攻来都看不清。如果每次受击都简单触发同一段预设震动，第二次冲击有时听起来和看起来都像把第一段重播了一遍，既没有叠加出连续挨打的沉重感，也容易打断对战场方位的判断。在 GDC 2016 的分享中，Squirrel Eiserloh 将这类镜头响应问题拆解为受击强度如何随事件变化、镜头运动轨迹怎么生成，以及多目标同屏时画面该如何分配。本文根据该次演讲的原始讲义整理而成。[GDC 场次](https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing) · [原始讲义](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf)

<span id="叠加受击单独控制镜头振幅" aria-hidden="true"></span>

## 用 Trauma 状态累加受击，并用非线性曲线分离振幅

讲义中并没有直接叠加摄像机的位移或旋转角度，而是先在 `[0, 1]` 区间内维护一个名为 `trauma` 的受击压力状态。每次受击事件都会往这个数值里累加压力，随后随着时间推移按固定速率线性回落，最终再通过平方或立方映射计算出实际的镜头抖动强度。

假设单次轻击向 `trauma` 注入 `0.3` 的增量，且两次攻击间隔极短、暂不计期间的衰减，系统内的受击压力就会直接叠到 `0.6`。经过平方曲线映射后，单次轻击对应的振幅峰值是 `0.09`，而紧接着的第二击会把峰值推高到 `0.36`——在保留轻击克制感的同时，让连击产生了翻倍以上的冲击层次。

除了振幅大小，镜头的运动轨迹同样决定着打击的顿挫感。如果在每一帧独立抽取随机数来决定偏移方向，摄像机就会在相邻帧之间生硬跳变；改用按时间采样的连续噪声后，开发者就能分别控制抖动的连续性、振荡频率以及最大偏转角度。此外，如果项目需要回放系统完整复现当时的受击震动，在实现时还必须保证一致的时间基准与随机数种子。[讲义第 11–19 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=11)

<span id="镜头可以给落地和跳起不同的反应" aria-hidden="true"></span>

## 区分垂直运动方向与多目标的视野边界

镜头对位移的追随同样不该在所有方向上完全均等。Eiserloh 提出的非对称跟随策略允许为横向、纵向，甚至向上和向下设置不同的追随权重。设想一个横版动作游戏中的角色正在连续跳跃：如果镜头每次都按相同比例死死向上追随，底部的地面平台就会频繁滑出再切入画面边缘，迫使玩家分出一部分注意力去重新确认落点。面对这种场景，可以先通过关卡约束在角色脚下留出足够的观察空间，再根据角色的实际运动方向动态调整镜头的追随响应。

双人同屏的镜头切换遵循着同样的可见性逻辑：当两名角色的距离尚能被同一个镜头 comfortably 容纳时，系统只保留单个共享画面；一旦两人走散超出容许范围，再为各自渲染独立视图，并利用 Voronoi 分区来计算两个画面之间的接缝位置。为了防止两名角色在临界距离附近反复走动时触发画面频繁硬切，讲义特意引入了内外两道距离阈值，让镜头在中间过渡区域内逐步融合。[讲义第 20–27 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=20) · [第 37–44 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=37)

<span id="用命中脚本验证可读性" aria-hidden="true"></span>

## 用受控脚本与试玩测试验证画面可读性

在敲定参数之前，可以在自己的相机原型里录制单次轻击、短间隔双击和单次重击三段测试脚本。在对比过程中，保持命中点、音效和角色受击动作完全一致，并用同一组噪声种子分别测试线性映射与平方映射，记录下三项客观指标：振幅峰值、震动衰减到低强度所需的时间，以及敌方目标偏离准星中心的最大距离。

随后让试玩者观看或操作这些片段，要求他们尽快指出下一次攻击的方向。如果某组参数在视觉上更有冲击力，却拖慢了试玩者的方向判断，可以先试着调低最大角度上限，在保住轻击与重击层次感的前提下把准星附近的视野还给玩家。另外，如果项目需要让非对称跟随在不同帧率下保持一致的手感，可以把每帧的插值权重写成 `1 - exp(-rate * dt)`，并用不同帧率录制的相同时间长度片段来对比跟随延迟是否一致。
