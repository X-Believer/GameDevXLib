---
title: "菜单里选了困难，重开游戏后谁来恢复它？"
subtitle: "从一个难度枚举追到存档槽和 GameMode，找出界面选择与下一场实际规则之间的两次交接。"
kind: "课程对读"
group: "Throne · In-Game Widgets"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne SaveGame 难度 持久化 枚举 槽位 GameMode InitGame UMG"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 写槽与读取结果","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L218-L241"},{"label":"个人实现 · 生存模式读入难度","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L23-L33"},{"label":"个人实现 · 游戏模式默认难度","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneBaseGameMode.h#L21-L26"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/e655845e94a4184b0bf5b14c79f7b7d6944f8ad8"}]
---

把难度改成困难，离开设置页再回来，选项仍亮着。这只能说明本次界面还记得选择。更有说服力的验证是退出进程后直接进入生存关卡，看控制波次的游戏模式实际读到了哪个枚举值。

## 一次选择经过哪两次交接？

设置页把选择交给写入函数。个人实现新建 UThroneSaveGame，将枚举存入 SavedCurrentGameDifficulty，再以游戏标签生成的固定槽名、用户索引 0 写盘。读取函数用相同的槽名和索引检查记录，加载成功并确认类型之后才给输出参数赋值、返回 true。这里有两个容易混淆的身份：槽位决定从哪里取，存档类决定里面的数据能怎样解释。[个人实现 · 写槽与读取结果](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L218-L241)

第二次交接发生在关卡初始化。生存模式在 InitGame 里尝试读取，只在成功时覆盖 CurrentGameDifficulty。基类将初始值设为 Medium，所以一份全新档案也有明确的运行规则。这个消费端可以从个人仓库直接定位；课程第 22 节结尾才把“让游戏模式接上设置”留给下一步。[个人实现 · 生存模式读入难度](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L23-L33) · [个人实现 · 游戏模式默认难度](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneBaseGameMode.h#L21-L26)

## 用两次冷启动排除假成功

建议准备一个独立测试槽。第一次让槽位为空，记录 InitGame 后的难度；第二次从菜单选择困难，退出进程，再直接进入关卡，记录同一位置。若菜单显示困难而游戏模式仍是普通，依次检查两端槽名、用户索引和读取返回值。代码还保留了写入返回值 bWasSaved，但没有把结果返回给调用者。在产品里若要提示“设置已保存”，可以把提示绑定到真正的写入结果。

阅读定位为 In-Game Widgets 第 21 节 02:30 至 03:16 的字段与槽位（字幕至 04:05），以及第 22 节 04:52、07:54 附近的写入和取值（字幕至 11:58）。

