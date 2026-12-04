---
title: "玩家点下鼠标时，Aura 究竟把什么传给了服务器？"
subtitle: "拆开一次光标命中，从本机采样、目标数据封装，到技能激活与预测窗口的关联。"
kind: "课程对读"
group: "Aura · Ability Tasks"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS FHitResult TargetData 鼠标命中 FScopedPredictionWindow SpecHandle 预测键"
status: "课程字幕与个人实现对读"
related: ["aura-target-arrival-order"]
sources: [{"label":"个人实现 · 本地采样与发送","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046"},{"label":"随课提交 · 第 6 节发送光标数据","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/a8c571f5206ab765263a79d31593764ce811739a"}]
---

玩家点击地面后立刻看见技能反馈。远端服务器没有玩家屏幕上的鼠标，要知道这次点击指向哪里，就得把“刚才点到的东西”变成可以随技能传递的数据。

Aura 是一套用 Unreal Gameplay Ability System（GAS）制作俯视动作 RPG 的课程工程。这里看的是需要光标位置的主动技能。鼠标投向关卡时，本机可以做碰撞查询；服务端处理这次技能时，再用目标数据告诉技能应该观察哪个位置或对象。先把这两个动作分开，后面就能理解一次点击为什么同时带位置和施放身份。

## 命中结果为什么外面还有一层句柄？

本机任务从技能的 ActorInfo 拿到玩家控制器，按项目的 ECC_Target 通道取一次光标命中。代码把 FHitResult 放进 FGameplayAbilityTargetData_SingleTargetHit，再把这项数据加入 FGameplayAbilityTargetDataHandle。这里一次点击只有一个命中，后面的技能逻辑仍能用统一的目标数据接口。调试时先看命中是否符合关卡的碰撞设置，再看任务有没有发送；这两步失败都会表现为技能打向意外的位置。[个人实现 · 本地采样与发送](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

例如鼠标落在怪物脚边，地面和怪物又使用不同的目标碰撞响应。碰撞查询先决定这次射线实际碰到哪个组件，打包只负责把结果交给技能。若双方记录到了同一个 ImpactPoint，但策划想让光标优先选怪物，应核对命中通道或选择规则。若本地记录正确而服务端没有消费这份数据，再沿本次激活去查发送与接收。

## 同一种技能连续点两次，怎么区分？

发送时还带上能力规格句柄和本次激活的预测键。规格句柄指出授予角色的是哪一项能力；本次激活的预测键让接收方把数据对到这一次施放。函数先创建 FScopedPredictionWindow，传参末尾还有当前作用域的预测键。阅读时值得分别圈出这两个参数：接收任务取数据时匹配的是规格句柄和激活预测键。完成发送后，本地任务还要检查此时能否广播，再把命中交给本地监听者。[个人学习仓库 · 本章完成提交](https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046) · [个人实现 · 本地采样与发送](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

## 先验证采样，再验证传输

在地图上放两块可辨认的地板，分别点击它们。建议记录激活预测键、命中的组件和 ImpactPoint，并在服务端对应回调中核对。不妨再安排一次点击空处：这份个人代码调用光标查询后继续打包，任务本身没有用查询返回值筛选有效命中。若设计要求只能落在有效地面，应该明确由哪一层判定。这里的“收到点击”与“允许在该点生效”是两个需要单独验证的结果。

阅读定位为 Ability Tasks 第 6 节英文字幕（至 13:42），03:43 附近封装命中，06:12 讨论规格句柄，10:26 调整委托。本节的随课提交和个人仓库的章节提交分别列在来源中。

