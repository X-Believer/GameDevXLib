---
title: "覆盖了哪一个存档？让确认框给玩家一次真正的核对"
subtitle: "用存档槽的时间、地点和操作结果，检查一条警告是否支持纠错。"
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design","authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 115 错误提示 存档 覆盖 撤销 键盘 确认"
status: "官方设计指南研读"
sources: [{"label":"Microsoft Xbox Accessibility Guideline 115","url":"https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages"}]
---

当玩家点击「覆盖」后，屏幕上只跳出一句「确定吗」，虽然能拦住随手点错，却没有说清眼下选中的到底是二十小时的主存档，还是刚建立不久的临时档。

<span id="错误应该出现在玩家能修正它的地方" aria-hidden="true"></span>

## 把核对与纠错放回操作发生的现场

XAG 115 把输入错误就地提示，以及修改或删除存储数据前的审阅和纠正机会放在一起讨论，同时举出设置未应用、商店交易和重置的例子。对于需要二次确认的动作，指南也提醒提供不用长按的替代方式，核心落在玩家能否看清要改什么，以及有没有退路。

<span id="在覆盖前展示决定所需的信息" aria-hidden="true"></span>

## 在确认覆盖前摊开关键状态与失败去向

在本站例子中，确认框会列出目标槽的地点、游戏时长和最近保存时间，并写明这次操作会用哪一份进度去替换它；取消返回后，原来的选中项保持不变。一旦保存写入失败，错误提示直接停留在对应槽位旁边并保留当前游戏状态，而不是只在角落闪一下「操作失败」，否则玩家很难判断该换个槽位还是重新进入游戏。

<span id="从两个相似存档开始测试" aria-hidden="true"></span>

## 用两份相似存档验证确认与重试路径

测试时可以先准备两个同名但时长不同的存档槽，故意选错其中一个，进入确认框找出差异后再取消，接着去覆盖真正的目标。实测过程还要记录能否只靠键盘完成整套核对，以及写入失败后重试时焦点是否仍停在同一个槽；真正的数据持久化需要另做验证，这一步界面测试回答的是玩家提交前有没有足够的信息纠错。
