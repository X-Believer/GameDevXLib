---
title: "把输入、移动和绘制拆开后，角色为什么慢了一帧？"
subtitle: "用一个传送带角色观察组件共享状态与更新顺序。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Component 组件 通信 更新顺序 状态依赖"
status: "公开章节选段与实例推演"
sources: [{"label":"Robert Nystrom · How do components communicate with each other?","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/component.markdown#L510-L588"}]
---

## 画面可以是对的，只是来自上一帧

Nystrom 拆分角色时比较了通过宿主共享状态、组件直接引用等通信方式。共享位置和速度让组件少了解彼此，却把先后关系藏进更新顺序：输入变速度，移动变位置，绘制再读位置。若绘制先运行，记录到的是上一帧的值，即使每个组件内部都按设计工作。

## 写下同一帧的三个观察点

本站举一个沿传送带前进的角色。起点为 5，本帧输入把位移设为 2。先更新移动再采集绘制值，屏幕读到 7；颠倒后，这一帧显示 5，内部最终位置仍为 7。若测试只比较帧结束时的角色坐标，两种顺序都会通过。可以给测试增加「本帧提交给绘制的位置」这个独立观察点，或者明确系统有意展示上一份快照。

## 只公开确实需要共享的部分

把每个领域的所有字段塞进宿主，会让无形对象也携带仅绘制需要的数据。反过来，让绘制组件直接调用移动组件虽然容易理解，也会引入对该组件存在的依赖。挑一个没有移动组件的摆件和一个有移动的角色各装配一次，检查谁需要谁、缺少某项时由谁报告问题，再决定是传一份位置快照、暴露小接口，还是固定依赖。
