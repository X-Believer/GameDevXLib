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

## 一条街也是一张主菜单

作者参与了《绝区零》从首个可玩演示到测试初期的制作。对他负责的早期六分街而言，录像店周围既是角色生活的地方，也是进入各项功能的起点。他先向系统设计同事收集入口，再用气泡图讨论距离、先后与可视关系。若两家店经常接连使用，玩家应该能在离开第一家时找到第二家；若路上会遇到剧情人物，还要给偶遇留出合适的位置。[早期关卡设计者的复盘](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

## 同一套角色、镜头和操控，换到街区会发生什么？

作者试过沿用高速战斗场地的尺度。战斗时，玩家关注移动中的威胁；逛街时，人会在门口停下，店面和天花板就有了日常生活作参照。于是前者能容纳高速动作的空间，在后者看起来大得出奇。团队转而为这里调整角色、镜头与控制的组合。进入美术阶段后，早期布局也经历了大幅变化，作者着力保住功能间的重要关系。这篇复盘解释的是早期方案，不能拿它当正式版街区的尺寸表。[尺度调整及后续改版](https://www.gamedeveloper.com/design/level-design-postmortem-sixth-street-zenless-zone-zero-)

## 把两种失败量给自己看

在灰盒里放入口、柜台和下一家店三处目标。先以任务提示引导玩家连续办两件事，记录从离开柜台到看见下一入口的时间。再关闭提示，让玩家在门口停十秒，指出哪件东西相对于角色显得异常。第一次测导航成本，第二次找参照物错位。若路线顺畅但门把手像篮球一样大，缩短商店间距只会解决错的问题。
