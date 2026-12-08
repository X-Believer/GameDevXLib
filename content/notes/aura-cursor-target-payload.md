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

玩家在俯视动作 RPG 中点击地面，往往期待立刻看到技能反馈，但远端服务器并没有玩家屏幕上的鼠标。围绕 Unreal Gameplay Ability System（GAS）构建的课程工程 Aura 中，涉及光标位置的主动技能需要把本机的点击结果转换成可随技能施放传递的数据。本机负责在关卡中执行碰撞查询，服务端或接收方则依赖目标数据判断技能该关注哪个位置或对象；将采样与施放身份分开，有助于看清一次点击为何同时携带位置与施放上下文。

<span id="命中结果为什么外面还有一层句柄" aria-hidden="true"></span>

## 为什么单次光标命中还要包进目标数据句柄

在本地控制的客户端上，技能任务会从技能的 ActorInfo 获取玩家控制器，并沿项目设定的 ECC_Target 通道执行一次光标下射线查询。随后代码将得到的 FHitResult 装入 FGameplayAbilityTargetData_SingleTargetHit，再把这项数据加入 FGameplayAbilityTargetDataHandle。即便单次点击只产生一个命中结果，上层技能逻辑仍可通过统一的目标数据接口处理该载荷；若技能落点异常，通常应先核对碰撞查询实际命中了什么，再排查网络或任务传输。 [个人实现 · 本地采样与发送](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

以鼠标停在怪物脚边为例，地面与怪物在目标通道上的碰撞响应可能不同。射线查询先决定本次实际命中的组件，打包逻辑只负责把结果交给技能。如果客户端与服务端记录到了相同的 ImpactPoint，但设计上希望光标优先锁定怪物，就需要检查命中通道配置或目标选择规则；若本地采样已经准确而服务端未消费数据，则应顺着本次施放链路检查发送与接收。

<span id="同一种技能连续点两次怎么区分" aria-hidden="true"></span>

## 连续施放同一技能时如何区分并本地广播

发送目标数据时，客户端还会一并传入能力规格句柄与本次激活的预测键。其中能力规格句柄标明授予角色的是哪一项能力，激活预测键则让接收方把数据对应到具体这一次施放。调用期间代码会先创建 FScopedPredictionWindow，并在参数末尾传入当前作用域的预测键；阅读实现时可把这两个预测相关参数分开辨认，因为接收端检索数据时匹配的是能力规格句柄与激活预测键。 [个人学习仓库 · 本章完成提交](https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046)发送完成后，本地任务还会检查当前能否广播任务委托，随后才把命中结果交给本地监听者。 [个人实现 · 本地采样与发送](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L34-L58)

<span id="先验证采样再验证传输" aria-hidden="true"></span>

## 如何把光标采样与数据传递拆开验证

排查或验证时，可以在关卡中放置两块易于区分的地板并分别点击，记录每次的激活预测键、命中组件与 ImpactPoint，再与服务端对应回调中的观察结果逐一核对。接着可再尝试点击空处：在这份个人实现中，调用光标查询后会继续执行打包，任务本身并未根据查询返回值过滤有效命中。如果技能设计要求必须落在有效地面上，需明确由哪一层承担校验；“收到点击”与“允许在该位置生效”属于两项需要分别验证的结果。

在 Ability Tasks 第 6 节英文字幕（时长至 13:42）中，03:43 附近涉及封装命中结果，06:12 讨论能力规格句柄，10:26 调整相关委托；随课提交与个人仓库的章节提交在来源记录中是分开列出的。
