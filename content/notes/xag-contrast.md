---
title: "任务文字在雪地里消失了，该从哪一帧量起？"
subtitle: "用同一条 HUD 提示穿过室内、雪地和明暗交界，找出最接近前景色的位置。"
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design","authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 102 对比度 动态背景 HUD 字幕底板"
status: "官方设计指南研读"
sources: [{"label":"Microsoft Xbox Accessibility Guideline 102","url":"https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast"}]
---

任务追踪器在设置界面很清楚，角色一推开仓库门，「去码头」三个字就融进了外面的亮天。菜单截图里的黑底从来没有跟着角色走进场景。

## 同一句话里的背景可能有两种亮度

微软在 XAG 102 中把非纯色背景单独列出，要求对照背景中与文字对比最弱的部分。平均整块截图的亮度会把问题藏起来。把「去」放在门框上、「码」放在天空上，实测时应分别取文字覆盖位置附近的背景，记录最弱的一项。小地图图例、滑块和方向标也有同样的问题。

## 给提示一个可预测的底色

本站的小实验是把相同文字同时放在仓库内景、雪地和明暗交界三张静帧上，先开关描边，再单独改变底板的不透明度。描边能勾出字形，但笔画细、场景纹理密时，内侧仍可能难读；可调的纯色底板能把影响前景的背景范围收小，代价是多遮住一部分游戏画面。应让玩家能在接近实际 HUD 的预览中比较两种设置。

## 记录最差位置

截图保留原始分辨率，记录前景色、采样位置、底板状态和所用对比度工具。把 HUD 挪到天空与屋檐的交界处重跑同一条路线；如果测试只覆盖一整块均匀白底，仍无法回答文字掠过明暗边界时哪一个字最先变得难读。
