---
title: "角色 A 在更新时离场，为什么角色 B 这一帧没有行动？"
subtitle: "一次三元素遍历，足以看清游戏循环应该给新增和移除定义什么语义。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Update Method 遍历 删除 Tick 帧边界"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Be careful modifying the object list while updating","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284"}]
---

## 名单和执行顺序同时变化了

Nystrom 的更新方法章节讨论了遍历对象列表期间的新增和删除。如果更新时立刻改动容器，后续元素的位置会改变。团队需要规定某一帧开始时谁有资格行动，以及帧中创建或销毁的成员从何时起生效。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/update-method.markdown#L240-L284)

## A、B、C 三个名字就能复现

本站在 Python 列表上将三个名字依次排列。访问 A 时立即删除 A，列表变成 [B,C]；下一次迭代走到新的下标 1，实际访问顺序为 A、C。这个结果只说明这种遍历的具体行为。UE 项目里采用的容器和遍历方式可能有另外的失效规则，应针对真正的更新入口验证。

## 给“本帧还能不能行动”写一条约定

一个可选方案是帧内只记录新增和移除请求，下次遍历前再更新名单。若 A 本帧还能消除尚未行动的 B，则需要另外标记 B 的逻辑状态，轮到它时先检查。把“从容器删除”和“从玩法上立即失效”分开，既能保护遍历，又能保证已退场的角色不会突然行动一次。测试时把 A、B 的顺序互换，再检查新生成的 C 是在哪一帧第一次更新。
