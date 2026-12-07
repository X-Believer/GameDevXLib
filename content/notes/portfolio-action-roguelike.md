---
title: "Action Roguelike｜组件式动作与世界存档"
subtitle: "用 C++ 动作组件组织冲刺与攻击，以接口筛选可保存物件，分析对象标识和存档恢复。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Tom Looman"]
keywords: ["Learning_ActionRoguelike","UE 4.27","C++","Actor Component","UObject","Gameplay Tags","RPC","SaveGame","序列化","对象标识"]
sources: [{"label":"Learning_ActionRoguelike","url":"https://github.com/X-Believer/Learning_ActionRoguelike"},{"label":"动作查找、本地执行与服务器请求","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionComponent.cpp#L113-L138"},{"label":"世界物件序列化与还原","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L270-L338"}]
related: ["shuyang-projects","looman-savegame-identity","looman-framework-lifetime","looman-pso-first-draw"]
---

按下冲刺键的瞬间，角色把动作名称交到动作组件手里；走到篝火旁触发存档时，Game Mode 则要在整张关卡里辨认哪些物件值得写进存档记录。围绕 Tom Looman 课程搭建的这套 UE 4.27 学习工程，把局部的动作调度与全局的世界持久化拆进两条彼此独立的职责入口。

<span id="让动作和世界状态各自归位" aria-hidden="true"></span>

## 动作派发与世界状态的各自边界

排查技能触发或联机手感时，核心入口落在 `URogueActionComponent`。收到动作名称后，组件先在已注册的动作列表里完成查找，接着调用 `CanStart` 校验启动条件，通过后再执行具体逻辑；与此同时，客户端也会向服务器发出启动请求。沿着这条调用链往下追踪，就能看清本地即时反馈和服务端权威决定各自停留在哪一层，以及当客户端与服务器的状态条件不一致时会产生怎样的分歧。

世界状态的保存与恢复由 Game Mode 接管。写入存档时，系统通过接口筛选出需要持久化的 Actor，收集它们的对象名与变换信息，并把标记为 `SaveGame` 的属性字段序列化进存档记录。读档还原时，Game Mode 依据 Actor 名称重新匹配关卡中的场景对象，写回存档属性，再通过接口回调通知对象刷新自身表现。如果拿关卡里的一个箱子做验证，只要在编辑器中修改了它的对象名称，读档后就无法再匹配到旧记录——这个现象直接说明了为什么持续演进的地图往往需要一套脱离命名变动的稳定 ID。

<span id="简历表述" aria-hidden="true"></span>

## 工程实践与简历表述要点

如果要在简历或技术面试中概括这段 UE 4.27 实践，重点可以落在动作解耦与状态持久化两条工程主线上：

- 在 UE 4.27 与 C++ 环境下实现组件式动作分发与服务器 RPC，梳理冲刺、攻击等动作的启动条件与双端执行路径。
- 借助 UE 反射序列化与 `SaveGame` 机制记录世界物件，能够清晰说明读档时的对象匹配方式、存档版本演进以及表现状态重建的边界。
