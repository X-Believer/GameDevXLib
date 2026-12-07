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

角色先吃了一下轻击，半秒内又被砸中，你希望玩家感觉事态在升级，同时还能看清下一招从哪边来。简单地为每次命中播放同一段震动，第二次有时只像把第一段重播一遍。Eiserloh 在 GDC 2016 把这类问题拆为强度怎么随事件变化、镜头怎么移动，以及多个目标怎样共享画面。本文按原始讲义研读。[GDC 场次](https://www.gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing) · [原始讲义](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf)

## 叠加受击，单独控制镜头振幅

讲义把受击压力存为 `[0, 1]` 里的状态 `trauma`，事件累加，时间让它匀速回落，最后用平方或立方映射出抖动强度。假设单次轻击加 0.3，两次紧挨着且暂不计衰减，平方曲线给出的峰值会从 0.09 到 0.36。顿挫感还取决于运动轨迹。每帧独立抽随机数会让方向突然跳变；按时间采样连续噪声后，可以独立调连续性、频率和最大角度。回放若要复现效果，还要用一致的时间基准和种子。[讲义第 11–19 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=11)

## 镜头可以给落地和跳起不同的反应

Eiserloh 的非对称跟随允许横向、纵向，甚至向上和向下使用不同的追随权重。想象横版角色连跳：镜头若每次等比例向上追，地面平台可能频繁进出画面，玩家还得分一部分注意力找落点。可以先用关卡约束给脚下留出空间，再按运动方向改变响应。分屏也从可见性开始：两人尚能共用镜头时保留一个画面，超出容许范围再为各自渲染视图，用 Voronoi 分区决定接缝。讲义给内外两个距离，在中间区域逐渐融合，避免两人在临界距离走动时镜头反复硬切。[讲义第 20–27 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=20) · [第 37–44 页](https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf#page=37)

## 用命中脚本验证可读性

在自己的相机原型里录下单次轻击、短间隔双击和重击三段。保持命中点、音效和角色动作一致，用同一组噪声对比线性和平方曲线，并记录峰值、衰减到低强度所需时间、目标离开准星中心的最大距离。再请试玩者尽快指出下一次攻击的方向。峰值更好看但判断更慢时，可以先降角度上限，保留轻重层次。需要跨帧率的跟随时，可把每帧权重写为 `1 - exp(-rate * dt)`，再用不同帧率下相同长度的录像对比跟随延迟。
