---
title: "《云顶之弈》两套装备图叠在一起，为什么只重发移动客户端？"
subtitle: "用 11.15 的装备显示故障理解跨端版本边界：服务端规则、游戏数值和本地图像各有发布路径。"
kind: "行业报道"
group: "Riot Games · 线上质量复盘"
year: "2021"
categories: ["industry","engine"]
sourceAuthors: ["Alex Sherrell","Gavin Jenkins"]
keywords: "云顶之弈 Teamfight Tactics TFT 热修复 跨平台 补丁 上线 资源版本 QA 移动端"
status: "质量与工程团队原文专题研读 · Game Data and Patches、Bug 2"
sources: [{"label":"Alex Sherrell、Gavin Jenkins · Bug Blog: TFT Bugs and Patches","url":"https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches"}]
---

## 玩家看到一件错装备，问题究竟住在哪里？

《云顶之弈》加入光明装备后，手机玩家看到新装备图标上还压着一张旧的暗影装备图。两层画面叠在一起，容易让人先怀疑装备逻辑，但团队把问题追到了设备上的美术文件。变更同时进了线上版和后续版，修复需要重新发布移动客户端，桌面客户端没有受到这处图像问题的影响。 [原文「Bug 2: Mobile Art Assets」](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

## 先问设备上缺少什么，再决定如何发布

文中介绍的系统里，Lua 负责技能何时生效之类的逻辑，Game Data Server 保存原始数值，而客户端持有美术资源。若服务器能让装备按正确攻击力结算，它仍然无法凭一次数值热修复替设备换掉错误图层。反过来，数值配置出错也未必需要每位玩家再下载整份客户端。一次修复动到了哪一层，决定谁需要得到新数据，以及哪个旧版本还可能与它相遇。[Game Data and Patches 与移动提交说明](https://www.riotgames.com/en/news/bug-blog-tft-bugs-and-patches)

## 为同一个道具做两次验收

在自己的联机原型里，先把一个道具的加成数值改错，再单独让它的稀有度边框叠两层。让客户端分别显示道具图、说明文字和结算结果。把“数值所有者、图片所有者、受影响端、修复后要复测的版本组合”写到两张工单上。若两张工单的回答完全相同，说明团队还没有掌握客户端与服务端之间真正的发布边界。
