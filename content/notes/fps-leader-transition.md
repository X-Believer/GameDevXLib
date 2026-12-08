---
title: "并列第一时，谁该听到“你失去了领先”？"
subtitle: "比较计分前后的领先者集合，把玩家名次转化为可验证的播报条件。"
kind: "课程对读"
group: "FPSMultiplayer · 计分系统"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameState 排行榜 并列第一 领先者 状态转移 记分板"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"重建最高分玩家集合","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48"},{"label":"独占领先和并列查询","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62"},{"label":"前后两个状态产生播报","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

想象一场对局里，玩家 A 以 `3∶2` 领先玩家 B，而 B 在下一次得分后追平比分。如果排行榜只记录单个第一名，同分玩家在排序里的先后顺序就会直接决定提示音落到谁头上；而在一份个人实现中，做法是先收集所有最高分玩家，再把独占榜首与并列第一拆成不同的状态来处理。

<span id="播报依赖前一次排行榜" aria-hidden="true"></span>
## 对比前后榜单一并判定提示状态

结算逻辑依赖更新前的排行榜快照，而不是只看得分后的最终结果。具体来说，`GameState` 会对玩家数组副本按淘汰得分降序排序，把连续处于最高分的成员收集进 `Leaders`。 [重建最高分玩家集合](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48)只有当 `Leaders` 人数恰好为一时，才存在“唯一领先者”；若人数至少为两人且包含当前玩家自己，则属于“并列第一”。把玩家身份和最高分都保留下来，就能在结算前后对照出状态变化。 [独占领先和并列查询](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62)

在更新榜单之前，结算流程会先记录旧的唯一领先者，以及得分方此前是否处于并列状态，随后再刷新排行榜。当 B 刚把比分追成并列时，代码会设置“追平”标志；与此同时，由于更新后的唯一领先者已经不存在，原本的唯一领先者 A 也会收到“失去领先”的通知。 [前后两个状态产生播报](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162)这实际上把“失去领先”理解成了失去独占第一的位置，至于这种说法是否贴合玩家对提示文案的直觉，还需要和表现设计进一步核对。

<span id="三次得分给出一份验收样例" aria-hidden="true"></span>
## 用三步得分走查并列与落后语义

要把这种状态切换看清楚，可以从 `A=3`、`B=2` 的局面出发，走一遍三步得分变化：先由 B 得分追平，再由 B 得分反超，最后由 A 得分再次追平。在每一步结算里，都可以把旧唯一成员、新唯一成员、并列成员以及通知接收人逐一记下来，用来核对提示是否符合预期。

如果文案希望 A 只有在真正落后于对手时才听到提示，那么当旧的唯一领先者仍然留在新的并列组中时，就需要加入额外的判断逻辑。仅仅依靠排序稳定性，并不能解决“失去独占”与“真正落后”之间的语义差异。

<span id="对读位置" aria-hidden="true"></span>
## 课程定位与源码参考

查对这段实现与状态判断时，可对照课程字幕中的两个位置：第 09 章第 012 节 `07:46` 处的领先者集合处理，以及第 013 节 `03:26` 处的追平判断。对应的源码参考固定在 Shuyang Xing 的个人学习提交 `eb646e5`。
