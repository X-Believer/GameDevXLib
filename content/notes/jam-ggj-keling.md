---
title: "《Keling》把修车做成合作游戏，队友什么时候该换岗？"
subtitle: "把十分钟营业时间画成一张订单表，找出接单、运件和维修中真正积压的一步。"
kind: "Jam 作品分析"
group: "GGJ Next 2026 · 印度尼西亚"
year: "2026"
categories: ["jams","design"]
sourceAuthors: ["Fractalistic Games"]
keywords: "Keling Bengkel Keliling 印尼 合作游戏 队列 工作分配 交接 十分钟"
status: "作者材料与获奖记录对读"
sources: [{"label":"开发团队作品与版本说明","url":"https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c"},{"label":"GGJ Next 国家奖名单","url":"https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners"}]
---

<span id="为什么多接一单修理厂反而更忙却没多修一辆车" aria-hidden="true"></span>

## 为什么修理厂更忙了，交出的车却没变多？

想象一下十分钟倒计时开始后的修车铺：电话响个不停，有人抢着接单，有人急着往维修工位跑，结果到了台前却只能干站着。在 Fractalistic Games 发布的抢先体验版（Early Access）说明中，玩家正是要在十分钟内处理顾客、管理备件并完成修理，同时可以在客服、配送和维修三个岗位之间自由切换。

把接待与备件拆开后，分工的瓶颈就暴露出来了。接起电话只是把顾客需求记录下来，并不等于维修工位马上能开工；如果备件还在配送途中，先一步赶到维修位的队友依然只能等。相比单纯比拼手速，《Keling》更考验两名玩家能否在动态变化里看出此刻究竟哪一个环节卡住了，从而及时补位换岗。[团队的版本与玩法说明](https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c)

<span id="给三张维修单画一条时间线" aria-hidden="true"></span>

## 用三张假想维修单，推演配送延迟如何拖垮工期

为了把这套三段式协作的瓶颈看清楚，本站搭建了一个双人纸面推演模型。需要注意，原作公开信息只设定了十分钟的总时限，下面各环节的具体耗时均为本站为了推演而设定的假设值：开局同时到达三张维修单，假设接单耗时 1 分钟、配送零件耗时 2 分钟、维修耗时 2 分钟。

在第一轮推演中，玩家甲连续接完三张单，玩家乙从第 1 分钟第一张单接完后便开始依次配送。这样一来，三批零件会分别在第 3、5、7 分钟送到工位；玩家甲只要做到零件一到就立刻开修，第三张单就能在第 9 分钟顺利完工，刚好卡在十分钟时限之内。

接着，我们在模型里保持其他条件不变，只把单次配送零件的耗时拉长到 3 分钟。此时零件到达工位的时间点会推迟到第 4、7、10 分钟。即便玩家甲依然在零件落地的瞬间零延迟动手，第三张单也要拖到第 12 分钟才能修完，直接超出了十分钟的营业窗口。

这组纸面推演也非常适合用来检验合作游戏的界面提示设计。测试时，可以先让界面只显示“已接单数”，跑完一轮后再给每张订单补上“等零件”或“可修理”的明确状态，对比观察队友在两轮中各自白跑到无法开工工位的次数。如果加上状态标签后，两名玩家在配合时依然需要频繁口头追问进度，下一步就可以重点检查界面是否让队友分清了眼前的零件究竟属于哪一张单。

<span id="这项荣誉对应哪个版本和评选" aria-hidden="true"></span>

## 版本依据与两项评选记录的区分

在查对作品背景与推演边界时，需要把公开资料与本站推演区分清楚。本文讨论的玩法机制均依据团队标为 Early Access 的作品说明，前文的三单排队与分钟级耗时模型则完全属于本站的推演练习。

此外，在作品的公开荣誉记录中，Global Game Jam（GGJ）将其列为 2026 年 Expert 组印度尼西亚 Best National Game；团队同时还记录了在 G4C Student Challenge 中获得 Own the Road 类别的 finalist 资格，这属于另一项独立评选。[GGJ 评奖记录](https://globalgamejam.org/news/global-game-jam-celebrates-2026-ggj-next-national-award-winners) · [开发团队的两项记录](https://fractalistic-games.itch.io/keling-bengkel-keliling-g4c)
