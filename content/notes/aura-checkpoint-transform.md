---
title: "关卡设计师挪了检查点，旧存档该把它挪回去吗？"
subtitle: "用一次真实的检查点读档说明，玩家达成的进度和关卡作者决定的位置可以分别恢复。"
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura Checkpoint 存档 ShouldLoadTransform bReached 关卡迭代 LoadActor SaveGame"
status: "课程字幕与个人实现对读"
related: ["aura-per-map-snapshot","looman-savegame-identity"]
sources: [{"label":"个人实现 · 按名匹配与读档顺序","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173"},{"label":"个人实现 · 检查点的恢复策略","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42"},{"label":"个人实现 · 碰撞与材质表现","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98"},{"label":"个人实现 · 已到达的持久字段","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"},{"label":"随课提交 · 第 14 节读回世界","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/55fd2160bcb53e41396a236e03dea3d4b9af5dee"}]
---

设计师为了让出生点离门远一点，把一座已发布关卡里的石碑移了两米。老玩家读档时应当仍算到过这里，可这座石碑究竟该站在哪里？Aura 留给每种物件一个回答这个问题的机会。

这里的读档从关卡里已布置的检查点对象开始。检查点的变换描述它当前在哪儿、朝哪边，达到状态则描述玩家曾经做过什么。地图版本更新后，关卡本身决定新位置，旧档仍可以提供到达状态。文章关注的是对象如何恢复，若出生位置也要迁移，还需沿玩家重生入口核对使用哪一份数据。

## 同一条记录，分三步应用

读档函数先在当前地图里找到实现保存接口的 Actor，用名称匹配其记录。匹配成功后查询 ShouldLoadTransform，再决定是否恢复变换；接着将字节读回 Actor；最后调用 LoadActor，让这个对象依据刚恢复的属性整理自身表现。这个顺序很重要：如果先刷新材质再读属性，画面取到的可能还是关卡里的默认值。[个人实现 · 按名匹配与读档顺序](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173)

设想读档时拿到名称匹配的旧记录，其中同时含坐标和保存字段。先问这个 Actor 是否接受旧坐标，再装入其持久属性，能保留地图作者的改动，也能让对象知道自己曾经被触发。外观和碰撞应等属性恢复之后再同步，便于从同一个进度字段推导出两者。

## 石碑保留哪些变化？

检查点对 ShouldLoadTransform 返回 false，所以新摆放的位置能够保留。另一方面，它把 bReached 声明成 SaveGame 字段。读档回调检查这个布尔值，已到达便重新走发光逻辑；该逻辑禁用触发球的碰撞，并创建动态材质。一次进度事实因此能同时驱动外观和交互。若只记了材质颜色，又漏掉碰撞，玩家回来后仍可能重新触发它。[个人实现 · 检查点的恢复策略](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42) · [个人实现 · 碰撞与材质表现](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98) · [个人实现 · 已到达的持久字段](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25)

## 用一个两版本练习做验收

在测试关卡 v1 到达检查点并存档。在版本控制分支上只移动原检查点，保持该对象名称和地图资源名不变，再用旧档加载。分别记录位置、bReached 与球体碰撞状态，三项都符合预期才算通过。再尝试重命名对象，看为何同一个设计实体会失去匹配。如果把关卡另存成新资源，地图键也会变化，实验同时改变了两个条件。若项目支持长期跨版本存档，就需要在重命名或拆图时设计兼容策略。以上为建议实验。

阅读定位为 Checkpoints 第 14 节英文字幕。05:52 开始讨论各类 Actor 是否恢复变换，09:50 附近加入检查点读档回调，末条至 15:46。

