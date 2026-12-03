---
title: "《异环》怎样让同一家商店在手柄和手机上都好用？"
subtitle: "从幻塔工作室的跨平台问答出发，把一次购物拆成业务状态、屏幕布局和玩家的具体手势。"
kind: "开发者访谈"
group: "Unreal Engine · 幻塔工作室"
year: "2026"
categories: ["industry","engine","design"]
sourceAuthors: ["Epic Games"]
interviewees: ["Kee Zhang"]
keywords: "异环 Neverness to Everness 幻塔工作室 UE5 跨平台 UI 手柄 触屏 布局密度 状态"
status: "开发者访谈中的跨平台设计研读"
sources: [{"label":"Epic Games · Kee Zhang 回答跨平台 UI 和菜单设计","url":"https://www.unrealengine.com/developer-interviews/crafting-the-urban-open-world-of-nte-neverness-to-everness-with-ue5-across-pc-playstation-5-and-mobile?lang=zh-CN","interview":{"format":"公开文字访谈","guest":"Kee Zhang"}}]
---

## 一笔交易，三种输入方式

访谈里，制作人 Kee Zhang 把《异环》的跨平台 UI 分成几层：各设备共用核心业务逻辑，界面依屏幕调整信息密度，操作则遵循对应平台的习惯。拿一笔虚构的商店交易理解就很直观：买的是哪件商品、库存够不够、交易成功后余额变成多少，各平台必须给出一致答案。玩家靠鼠标指向、手柄焦点移动还是直接点屏幕，是另一层决定。下面这家商店用来解释设计原理，原文没有公开商店的实现代码。[制作人谈跨平台 UI 与菜单](https://www.unrealengine.com/developer-interviews/crafting-the-urban-open-world-of-nte-neverness-to-everness-with-ue5-across-pc-playstation-5-and-mobile?lang=zh-CN)

## 横排变竖排之后，焦点该去哪儿？

本站举个容易漏测的情况。玩家在宽屏选中第四件商品时调整窗口大小，界面从多列改为单列。若选中项以“第二行第一个格子”保存，重排后焦点可能跳到另一件商品。用商品身份保留选择，再让新布局把它滚动到可见区域，就能把玩家的决定带到新界面里。手机这边还有不同的问题：数量调整或系统提示出现后，确认按钮是否仍在指尖能按到的地方？统一数据能解决前一个身份问题，却不能替你决定按钮应该多大。

## 用同一份购买记录做跨端验收

准备两件同价商品，给玩家只够买一件的钱。在桌面、手柄和手机上分别完成“选中第二件、打开详情、返回、确认购买”。记住三次最后的商品编号与余额，再看每一步操作有没有丢焦点、重复提交或认错目标。前一组检查交易是否一致，后一组记录各平台的交互代价。若只有手机失败，先拆清是业务调用收到两次确认，还是同一按钮被前一层弹窗盖住。
