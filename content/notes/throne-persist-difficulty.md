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

在设置界面将游戏难度切换为困难，退出页面再重新打开，界面上的选项依然保持高亮。这一现象只能说明当前的界面状态还记着刚才的改动，并不能证明数据已经落盘。更具说服力的验证方式是直接关闭游戏进程，重新启动并绕过设置界面直接进入生存关卡，观察负责控制敌人波次的游戏模式究竟读取到了哪一个枚举值。

<span id="一次选择经过哪两次交接" aria-hidden="true"></span>

## 一条难度设置的两次交接

从玩家点击选项到关卡按新难度刷怪，配置数据在底层需要完成两次独立的交接。

第一次交接发生在设置界面与持久化存储之间。在个人仓库的实现中，设置页将玩家的选择传递给写入函数，该函数会创建一个新的 `UThroneSaveGame` 实例，把难度枚举写入 `SavedCurrentGameDifficulty` 字段，随后使用由游戏标签生成的固定槽位名称以及用户索引 `0` 将数据写入磁盘。对应的读取函数则通过完全相同的槽位名称和用户索引检索记录，只有在加载成功且确认存档对象类型匹配后，才会为输出参数赋值并返回 `true`。 [个人实现 · 写槽与读取结果](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/ThroneFunctionLibrary.cpp#L218-L241)在这一步中，有两个概念极易混淆：槽位名称决定了程序去哪里寻找存档文件，而具体的存档类则决定了取出的二进制数据应该被解析成什么结构。

第二次交接发生在关卡正式加载的初始化阶段。生存游戏模式在 `InitGame` 函数中尝试读取上述存档记录，并且仅在读取函数明确返回成功时，才会用读取到的值覆盖自身的 `CurrentGameDifficulty` 变量。 [个人实现 · 生存模式读入难度](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L23-L33)由于基类默认将该变量的初始值设为 `Medium`，即便面对一个没有任何存档记录的全新环境，游戏模式依然拥有明确且安全的运行基准。 [个人实现 · 游戏模式默认难度](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneBaseGameMode.h#L21-L26)这一读取消费端的完整逻辑可以直接在个人仓库中定位；而在对应的《In-Game Widgets》课程中，直到第 22 节结尾才将“让游戏模式接上设置”作为下一步任务留给学员。

<span id="用两次冷启动排除假成功" aria-hidden="true"></span>

## 用两次冷启动排查“假成功”

为了彻底排除内存缓存带来的假象，可以使用一个独立的测试槽位，通过两次冷启动来验证整条链路：

1. **空槽基准测试：** 保持测试槽位为空，启动游戏并直接进入生存关卡，记录 `InitGame` 执行完毕后的 `CurrentGameDifficulty` 数值，确认其是否符合预期的默认基准。
2. **落盘恢复测试：** 重新运行游戏，在设置菜单中将难度选为困难，随后彻底退出游戏进程；再次启动后不经过菜单，直接进入生存关卡并记录同一位置的难度枚举。

如果实际测试中出现菜单界面显示为困难、但游戏模式内部依然按普通难度运行的情况，可以按顺序排查读写两端的槽位名称是否一致、用户索引是否同为 `0`，以及读取函数的返回值。此外，当前代码虽然用 `bWasSaved` 变量接收了写盘操作的结果，却没有将这个状态向上返回给调用者。在实际产品开发中，如果界面需要向玩家弹出“设置已保存”的提示，应当将该提示的触发严格绑定到真实的写入结果上。

对于需要对照原课程与代码细节的开发者，可以参考《In-Game Widgets》第 21 节 `02:30` 至 `03:16`（字幕延伸至 `04:05`）关于字段与槽位的讲解，以及第 22 节 `04:52` 和 `07:54` 附近（字幕延伸至 `11:58`）关于数据写入与取值的具体实现。
