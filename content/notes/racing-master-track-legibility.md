---
title: "《巅峰极速》采集了一条真实赛道，怎样让第一次来的人也会入弯？"
subtitle: "从网易主策划的赛道问答出发，把实地采集、弯前可见距离与触屏操作放进同一次试跑。"
kind: "开发者访谈"
group: "Unreal Engine · 网易游戏"
year: "2023"
categories: ["industry","design"]
sourceAuthors: ["Epic Games"]
interviewees: ["孙小军","张波","崔磊"]
keywords: "巅峰极速 Racing Master 网易 赛车设计 赛道 可读性 路线 辅助驾驶 地标 移动端"
status: "文字访谈专题研读 · 赛道还原、车辆采样与移动操作"
sources: [{"label":"网易《巅峰极速》团队谈赛道采集、路线和操作","url":"https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh","interview":{"format":"公开文字访谈","guest":"孙小军 / 张波 / 崔磊"}}]
---

## 开车的人比看风景的人更早需要答案

站在弯心拍照，入口、护栏和出口都很清楚。把相机放回驾驶位置，路边一排树却可能挡住出口，等看清弯角时已经错过刹车点。主策划孙小军将赛道要求归纳为能看见、能利用、能感知，并把第一次进入赛道能否辨认路线当作目标。团队以无人机、激光扫描仪和测光仪采集现场资料，这提供了真实环境的依据；哪些线索在驾驶速度下仍读得出来，需要进车里验证。[赛道还原问答](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

## 认错路线和转不进弯，是两张不同的工单

团队用车厂资料调校基础表现，又通过不同路面的实车采集比对操控与音效。制作人张波还提到，移动版专门简化了操作并提供辅助。一次冲出路肩，可能是玩家看错弯道，也可能是知道该往哪转，却来不及在触屏上打出动作。若把两种失败合并统计，很容易一边调低车辆难度，一边留下难辨的路口。[车辆反馈与操作平台问答](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

## 给第一次试跑的录像做两处标记

找一位没跑过这张图的玩家，请他在看清走向时说出“左”或“右”。回放时记录说出方向、开始刹车两个时刻，再拿相同车辆和机位重跑，只调整入口附近的地标或护栏走向。若识别时刻提前而刹车依然偏晚，就有理由把下一轮测试转向车辆反馈或输入辅助。
