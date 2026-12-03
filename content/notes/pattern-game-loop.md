---
title: "画面过了 38 毫秒，模拟究竟应该走几步？"
subtitle: "用三次渲染间隔推一遍固定步长、余量和追帧上限。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Game Loop 固定步长 累加器 余量 追帧"
status: "公开章节选段与实例推演"
sources: [{"label":"Robert Nystrom · Play catch up / Stuck in the middle","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/game-loop.markdown#L373-L464"}]
---

## 留住没满一步的时间

《Game Programming Patterns》把定步长更新和绘制分开：累计真实经过的时间，够一个模拟步才更新一次；不足一步的余量留给后面的帧。作者还讨论追赶次数和余量导致的可见跳动。这套推导适合用来读懂时序，具体引擎的物理、网络和显示刷新各有自己的调度。

## 用三次绘制检查实现

本站用 10 毫秒为教学步长，连续三帧分别经过 6、17、15 毫秒。第一帧没有模拟步，余 6；第二帧累计至 23，走两步，余 3；第三帧累计至 18，走一步，余 8。总共过去 38 毫秒，模拟推进 30 毫秒。把每帧除完的余数直接丢弃会让模拟长期落后，尤其在绘制很快、单帧经常不满一步时更明显。

## 卡顿之后先决定保住什么

如果某帧停了 500 毫秒，理论上欠了五十步更新。不限次数地追赶会拖慢下一次绘制；设上限后，则要决定未偿还的时间怎样处理。展示运动时还要区分已确认的模拟位置和用于平滑绘制的位置。调试界面上同时显示累积时间、实际模拟步数以及显示用的位置，有助于分辨看到的抖动究竟来自追帧、余量还是物体逻辑本身。
