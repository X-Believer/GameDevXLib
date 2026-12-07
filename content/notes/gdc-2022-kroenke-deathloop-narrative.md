---
title: "一切回到早晨，《死亡循环》怎么让玩家感觉自己往前走？"
subtitle: "Paweł Kroenke 从黑礁岛的日程、只播一次的无线电和会记得上一轮的角色，解释循环叙事怎样组织信息。"
year: "2022"
kind: "GDC 精读"
group: "GDC 2022"
categories: ["gdc","design"]
speakers: ["Paweł Kroenke"]
keywords: ["死亡循环","Deathloop","Arkane Lyon","时间循环","系统叙事","对白调度","玩家知识","非线性叙事"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1027796/How-a-Time-Loop-Influenced"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=LqC0TfPmgbA"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=LqC0TfPmgbA"},{"label":"Bethesda · 黑礁岛日程与地区导览","url":"https://bethesda.net/en-US/news/deathloop-blackreef-guide"}]
related: ["gdc-2022","tga-2021-deathloop","tga-2019-outer-wilds"]
---

科尔特第一次摸到黑礁岛的一处据点，可能只来得及听见几句闲谈，第二天却能专门绕回来，利用昨天弄懂的规律接近目标。这座岛每天早晨会恢复原状，科尔特要在同一天解决八名目标才能打破循环。Arkane Lyon 的叙事负责人 Paweł Kroenke 在 GDC 2022 追问的是，当剧情顺序交给玩家之后，场景怎么既能可靠地重复，又能让玩家看见自己的发现产生了后果。本文核读官方录像对应的公开英文机器转录，覆盖 00:11 开场至 1:02:10 问答结束。正文聚焦流程与信息设计，原演讲会谈到结局。[GDC 官方录像](https://www.youtube.com/watch?v=LqC0TfPmgbA) · [英文转录](https://dklassic.github.io/GDC-transcript/?v=LqC0TfPmgbA)

## 让重复出现的日程变成可以利用的情报

黑礁岛分四个地区，一天分四个时段，每个时段只能去一个地区，部分地点在特定时段不可选。序章之后，游戏先用一段依次前往指定地点的导览教会玩家怎么推进时间，再放开路线。多数居民知道循环的存在，却每次醒来都以为这是第一天。固定的闲谈、广播和人物行程让地图具有可预期性。玩家去过一次之后，下次就能预先安排从哪里接近，或者干脆把这个时段留给另一个地区。Kroenke 在问答中提到，早期原型在路线优化后可以很快通关。后来把精力转到线索上，玩家要查出怎样改变目标的作息，使原本散在不同地点的目标聚到一处。这样，同一条日程先用来判断世界是否可靠，后来又能成为玩家主动改动的计划。[02:00，地区、时段和导览](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=120s) · [09:34，可预期的环境怎样帮助计划](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=574s) · [56:59，问答中的线索与日程重排](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=3419s)

## 当有人真的记得上一轮，让玩家亲眼发现

科尔特和朱莉安娜都能保留记忆。两个人通话时可以借此聊昨天发生的事，因此团队不能随手把过场录音做成每天重播的循环素材。试玩还暴露了另一个问题，当其他角色也记得上一轮，玩家容易怀疑是不是游戏前后规则对不上。团队把半自主计算机 2-BIT 的记忆能力写成一次专门的揭示，让玩家能确认这台机器的表现值得留意。类似的判定也适用于任务提示。读完一份写着关键线索的文档后，有些玩家只记住刚捡到了一张纸，却发现任务已经更新。团队试过让科尔特用一句带有角色语气的话说出他刚发现的关系，补上从读材料到理解下一步的那一拍。[12:54，保留记忆的人](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=774s) · [14:54，2-BIT 的揭示](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=894s) · [45:19，发现后的角色短句](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2719s)

## 在玩家进场后的十几秒里，只交代一件事

无线电最适合在进场、玩家还没被战斗占住注意力时播放。团队原先想拼接开头、主体和结尾，写作和调度都复杂，最后改为独立的小段。每段大约 15 秒，只传一条信息，一次游玩中只会播一次。讲者估计最终约有 70–75 段，大约九成可以自由调度，少数涉及关键发现的通话要等前置事件。这个比例有设计含义。允许自由播放的笑话或背景信息能填进许多路线上，真正改变角色理解的句子则有明确的解锁时机。Kroenke 也说，大量条件、触发器和优先级最后堆进一份很大的可视化脚本。这样的系统值得尽早做一面调试视图，能看到某段为什么被选中，也能看到它因为哪条条件没满足而落选。[35:37，无线电播放窗口](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2137s) · [37:37，通话内容与排序](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2257s) · [40:03，脚本维护与调试](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2403s)

## 用两轮试玩区分世界重置、即时反馈与长期记忆

讲演里的墙面浮字原先在载入地图时才检查显示条件。任务只花几分钟时，这个办法还能让玩家把文字和上一段行为联系起来。一次探索拉到三四十分钟，隔张地图才出现的回音就很难认出来，团队为需要即时响应的部分补了脚本。做原型时，可以安排守卫每天重复一段对话，让同一轮里被切断的电源改变它接下来的行动，同时让玩家在次日依然能从日志找回自己发现的密码。记录玩家在两轮结束后能否说清哪件事恢复了、哪件事是他们刚刚改变的，以及哪件事会帮助下一轮。如果玩家既没听出当场的反应，也记不住发现，可以先看反馈是否贴近动作、线索有没有明确的用途，再决定要不要追加台词。[41:57，浮字延迟与任务变长](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2517s) · [48:33，固定内容与条件反馈](https://www.youtube.com/watch?v=LqC0TfPmgbA&t=2913s)
