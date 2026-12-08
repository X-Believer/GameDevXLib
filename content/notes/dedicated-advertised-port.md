---
title: "两个服务器实例都正常启动，为什么匹配可能给出错误端口？"
subtitle: "核对引擎默认值、启动参数解析和向托管平台登记的端口。"
kind: "课程对读"
group: "Dedicated Servers · 服务器配置"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "FURL DefaultPort 命令行 ProcessParameters GameLift 多实例 端口"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"解析覆盖端口的命令行开关","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70"},{"label":"默认端口与对外登记","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

在同一台机器上同时拉起两个测试服务器实例，两份日志都打印出“准备就绪”，客户端收到的连接信息却把人送进同一个房间。排查这类问题时，先把目光拆成三笔账：引擎打算监听哪个端口、进程实际打开了哪个监听端口、托管服务最终登记了哪个端口。

端口在这里横跨游戏进程与托管服务之间的交接边界。玩家连入时走的是进程本机真正打开的监听端口，而托管服务对外下发的是它登记下来的端口。两者正常情况下应当对应，但不能只盯着启动命令行里的数字抄一遍，而是要分别取出两边的真实结果做比对。

<span id="默认值如何被覆盖" aria-hidden="true"></span>
## 默认值覆盖与进程登记的边界

这段示例先从 FURL 配置读取默认端口，随后遍历解析出的命令行开关并按等号拆出键和值。键名比较不区分大小写，一旦命中 port 就转成整数并立刻返回，随后把结果填入 ProcessParameters 并调用 ProcessReady；没有匹配到开关时保留默认值，同一键重复出现时则按当前遍历顺序取第一个匹配项。 [解析覆盖端口的命令行开关](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70)

这条路径只负责算出数值并完成登记，既不会去核对进程实际绑定的端口，也不会在转换后检查数值范围。 [默认端口与对外登记](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)若在启动阶段加入配置校验，要求只接受单一有效值并在异常时直接报出启动错误，往往比静默沿用错误地址更容易定位是哪一份启动配置出了岔子。

双实例联调时，建议给每条日志带上同一套实例标识，把解析出的配置值、本机绑定结果和托管服务登记值分开记下来。哪怕两个实例的日志都走到了就绪提示，登记端仍可能拿到其中一个实例偏掉的数字；以实际监听和登记作为检查点，更容易判断偏差出在引擎绑定还是配置转交。

<span id="把例子写在一张对照表里" aria-hidden="true"></span>
## 三种对照场景与核查顺序

排查时可以对比三组常见情况：没有覆盖值、命令行键名大小写不同，以及两个实例各自配置了不同的覆盖值。每轮测试只记录本机监听端口和平台登记端口，不需要顺手去连其他系统。

如果两边数字对不上，就顺着配置到登记的链路往回查；如果两边数字一致，再核对分给客户端的是不是当前这局对应的游戏会话。

<span id="对读位置" aria-hidden="true"></span>
## 课程定位与源码参考

查对讲解节奏时，命令行端口解析对应课程第 04 章第 006 节 08:38，进程登记对应第 007 节 03:41；源码对照点位于 Shuyang Xing 的个人学习提交 79b3193。
