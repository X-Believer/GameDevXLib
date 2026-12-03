---
title: "每个机关都要亮灯和播声，基类该包揽多少事？"
subtitle: "从三个关卡机关的依赖清单，判断哪些操作值得放进共同基类。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Subclass Sandbox 子类沙箱 基类 依赖 机关 API"
status: "公开章节选段与实例推演"
sources: [{"label":"Robert Nystrom · What operations should be provided?","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/subclass-sandbox.markdown#L242-L302"}]
---

## 写给子类的操作也需要预算

Nystrom 讨论一种组织方式：基类提供一组操作，子类借此拼出自己的行为。给的操作少，子类常常还要直接访问外部系统；给得多，基类就逐渐知道音频、物理、表现等所有系统。作者特别提醒注意只供一两个派生类使用的操作，其维护成本却要由整个继承体系承担。

## 画出三个机关用到的能力

本站例子里，压板门、计时灯和升降桥都会切换启用状态、发出状态提示；只有升降桥要驱动轨道运动。可以先把统一的状态转换与提示放到共同层，轨道运动由桥自身持有。若团队准备引入五种轨道机关，再看这组调用是否已经形成值得抽出的共同协议。机械地把所有能力都做成受保护方法，会让新机关的作者面对一张不断变大的工具菜单。

## 用一个改动检验边界

把提示声的触发点从「收到输入」改为「状态切换成功」。三种机关原本都应遵守这条规则时，一处修改就有价值。再单独修改桥的运动插值，检查定时灯相关代码是否被迫重新理解轨道细节。前一个改动衡量共用带来的收益，后一个衡量多余耦合的代价。这里讨论的是设计取舍，仍需在真实项目里观察变更频率。
