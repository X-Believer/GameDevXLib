---
title: "一个宝箱箭头，怎样少掉一串来回确认？"
subtitle: "Adam Russell 拆解《LEGO 地平线大冒险》的小改动，说明怎样改善编辑器、真机试玩和玩家操作，又把工作量控制在可承受的范围。"
year: "2025"
kind: "GDC 精读"
group: "GDC 2025"
categories: ["gdc","design"]
speakers: ["Adam Russell"]
keywords: ["LEGO 地平线大冒险","Studio Gobo","边际收益","制作流程","编辑器工具","试玩","无障碍"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1035529/Building-Big-Impact-One-Brick"},{"label":"GDC 官方录像 · YouTube 转录面板","url":"https://www.youtube.com/watch?v=2qrzI8YCVgI"},{"label":"Adam Russell · 原始讲义","url":"https://media.gdcvault.com/gdc2025/Slides/Russell_Adam_Building_Big_Impact.pdf"}]
related: ["gdc-2025","design-blockout-playtest"]
---

关卡设计师放下一个乐高宝箱，模型两头太像，箱扣又容易被看成铰链。要确认箱子朝哪边开，得实际跑起来看。Studio Gobo 首席设计师 Adam Russell 在 GDC 2025 回顾《LEGO 地平线大冒险》时说，团队给宝箱加了朝向箭头，后来便不再收到宝箱放反的报告。他谈的是制作中频繁遇到的小问题，以及怎样让天天处理它的人有机会把改动做完。本文核读 GDC 官方录像中 0:00–29:04 的完整英文转录，包含 22:43 开始的问答环节。可在录像原页打开转录面板对照。[11:52，宝箱朝向箭头](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=712s) · [GDC Vault 场次](https://gdcvault.com/play/1035529/Building-Big-Impact-One-Brick)

## 把确认结果的那一步拉近

宝箱的箭头把判断移到了摆放的那一刻。抓边跳跃的可视化延续了同一个思路。做一段攀爬路线时，设计师原本要加载房间、操控角色试跳，才能知道两处边缘之间的距离合不合适。编辑器后来直接画出可抓边的跳跃范围，设计师也因此敢把平台间距摆得更有变化，利用到更多动作。战斗房做的是另一种提前验证。有些房间容不下指定的敌人组合，校验提示便把拒绝的原因写出来，让制作人员知道该改布局还是改配置。这些工具替人省去的是重进关卡或追查失败的时间，最终手感依然要在实际玩法里判断。[13:55，敌人组合校验](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=835s) · [14:24，显示抓边距离](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=864s)

## 让问题更容易被看见，也让下一次改动有人接手

Russell 给出的一个办法是把 Switch 真机放在团队平时工作的地方，改完就能顺手上设备检验。另一个办法是让各组到同一场试玩里给反馈。音频、关卡和其他工种看的是同一段体验，问题便有机会在当场找到相关的人。容易被遗忘、又不值得单独报缺陷的小建议，会记进每个生物群落的共享页面，每周一起过一遍。在问答里，Russell 说处理过的记录会归档，后来还查得出哪个房间改过几处。对编辑器工具，可以直接看单次操作缩短了多少。对一连串细微的关卡调整，这些记录至少能把反馈和改动对上，团队也就有了下一轮试玩的观察点。[09:33，真机、跨组试玩和反馈表](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=573s) · [23:06，改动怎么记录](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1386s)

## 给玩家的提示要说清楚接下来会发生什么

一个战斗房可能有不同的出口布局，清完敌人后出现的路点帮助玩家重新辨认主路。银色积木粒则把注意力引向边上的秘密，两种线索在同个场景里承担了不同任务。瞄准辅助也体现了类似的细分。玩家可以选用不同的吸附范围，例如让攻击更容易指向敌人的弱点。分析这些改动时，可以观察玩家在什么时候失去原本的目标。战斗一结束就在房间里兜圈，说明出口信号不够清楚。明知要打哪个部位，却反复对不准，才值得去试瞄准参数。把问题定位到实际发生的那一步，改动范围就好控制了。[15:26，出口路点](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=926s) · [15:45，银色积木粒与支路](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=945s) · [16:23，瞄准模式](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=983s)

## 先用一件改动算清楚代价

问答里有人担心工程师越做越多，最后把小修扩成新功能。Russell 的做法是让开发者判断能否当场解决，牵动其他人或明显变大的工作就交给制作团队和迭代计划。放到自己的项目里，可以选一次经常发生的确认操作，例如改完生成点后找到它、进入房间、走到能触发的位置。记下每周大约做几次、每次耗多久，再试一个可撤回的办法。改完按相同的任务走一遍，看耗时、误操作和漏检有没有一起变化。若只省了十几秒，却得让两组维护一套新数据，回报就要按整个流程重新算。[19:21，改动牵涉别的工种时](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1161s) · [27:14，小修怎么避免越做越大](https://www.youtube.com/watch?v=2qrzI8YCVgI&t=1634s)
