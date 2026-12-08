---
title: "开场倒计时结束了，为什么下一波的角色类还没就绪？"
subtitle: "沿软类引用、异步加载回调与生成入口，检查倒计时真正保证了什么。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne 软引用 TSoftClassPtr RequestAsyncLoad 异步加载 生成 波次 资源就绪"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 按波提交异步请求","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130"},{"label":"个人实现 · 倒计时进入生成","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73"},{"label":"个人实现 · 从预加载映射取类","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

在《Throne》的生存模式中，每一波敌人来临前都会留给玩家一段准备倒计时。如果在编辑器里反复试玩，倒计时归零的瞬间往往立刻就能看到敌人刷出；可一旦换到首次进关的冷启动环境，软引用指向的敌人类此时可能仍在后台加载。

排查这种冷启动生成异常时，建议在运行中同时记下两个关键时间戳：一个是开场倒计时结束的时刻，另一个是目标敌人类真正变得可用于生成的时刻。如果倒计时结束却没有刷出敌人，只要比对这两个时间点，并检查该条目是否自始至终都未加载成功，就能把问题范围缩小。为了进一步定位，可以在日志中把当前波次的“必需类列表”和“已加载类列表”并排打印出来。倒数刚归零时，哪怕只缺其中一项，也能直观地解释为何生成入口拿不到完整的数据。随后再把同样的测试放到资源已经预热的环境下重跑一遍，对比冷热两次的时间线，就能分辨出眼前的延迟究竟是正常准备期的一部分，还是卡在了某个特定的异步加载回调上。

<span id="一条软引用怎样变成能生成的类" aria-hidden="true"></span>

## 从软引用到可生成类的缓存链路

关卡数据表里保存的是敌人的软类引用，而非直接加载进内存的类指针。在每一波开始前，`PreLoadNextWaveEnemies` 会先清空上一波遗留下来的映射表，再遍历当前波次里所有非空的软引用，逐个发起异步加载请求。

异步请求的完成回调在真正拿到类对象后，才会把“软引用到类”的映射关系写入缓存字典；到了生成阶段，`TrySpawnWaveEnemies` 再通过 `FindChecked` 从缓存中把类取出来 [个人实现 · 按波提交异步请求](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130) ·。 [个人实现 · 从预加载映射取类](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163)在准备期提前发出异步加载请求，虽然能够把资源等待时间与玩家的准备时间重叠起来，但在对应的完成回调抵达之前，缓存字典里的这个条目始终处于不可用状态。

<span id="一个慢资源足以暴露什么" aria-hidden="true"></span>

## 单个慢资源推演出的时序边界

假设下一波次需要同时生成 A、B 两种角色，而当开场倒计时结束、流程准许生成时，角色 A 已经加载完毕，角色 B 却还需要 200 毫秒才能完成。如果在个人实现中，逻辑仅凭倒计时结束就直接从 `SpawningNewWave` 踏入生成流程，而没有把“本波所有必需类均已完成加载”作为显式前提，那么当代码执行到读取角色 B 的缓存条目时，`FindChecked` 所依赖的前提条件实际上尚未成立。 [个人实现 · 倒计时进入生成](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73)需要说明的是，这一场景是基于源码逻辑推演出的时序边界，并非一次已经复现的硬件设备故障。

<span id="怎样保住节奏又能诊断缺失条目" aria-hidden="true"></span>

## 兼顾关卡节奏与状态诊断的门控方案

要想既保留倒计时对玩家心理节奏的控制，又能防止缓存条目未就绪时强行开波，可以采用一套基于状态集合的门控设计：为每一波敌人分别维护“必需类集合”、“成功加载集合”与“失败加载集合”，同时允许倒计时与后台异步加载并行推进。

在这种结构下，只有当“准备倒计时归零”与“必需类集合全部进入成功集合”这两个条件同时满足时，系统才放行生成流程；一旦某个异步请求失败，也能通过失败集合向关卡流程抛出一个明确的可见结果。在验证这一机制时，可以利用测试替身分别按“B 先于 A 完成”、“A 先于 B 完成”以及“B 加载失败”三种时序顺序触发回调，观察并记录系统是否会在不该开波时错误放行。这样一来，关卡策划依然可以自由拉长或缩短倒计时来调整战斗节奏，而资源就绪条件也有了自己独立的验收标准。

若需对照源码中的具体实现位置，可参考《Survival Game Mode》课程第 9 节 07:32 至 13:37 附近的资源预加载流程（对应字幕延伸至 15:34），以及第 10 节 07:55 和 13:53 附近的取类与生成环节（相关演示持续至 19:06）。
