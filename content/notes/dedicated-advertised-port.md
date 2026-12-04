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

同一台机器上运行两个测试实例，两个日志都写了“准备就绪”。客户端拿到的连接信息却指向同一处。可以把问题拆为三个事实：引擎打算监听哪个端口、该进程实际监听哪个端口、托管服务登记了哪个端口。

这里的端口属于进程与托管服务之间交接的配置。游戏进程接收连接时使用本机已打开的监听端口；托管服务把登记的端口作为连接信息的一部分提供出去。这两个数通常应该配对，但相等与否需要各取一份真实值来比较，不能只看启动命令抄写的数字。

## 默认值如何被覆盖？

代码先从 FURL 配置取得默认端口，再遍历解析出的命令行开关，以等号分割键和值；键名不区分大小写，找到 port 后转换为整数并立即返回。随后将结果放进 ProcessParameters 并调用 ProcessReady。未找到开关时保留默认值。若同一键出现多次，按当前遍历顺序采用首个匹配项。[解析覆盖端口的命令行开关](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L53-L70) [默认端口与对外登记](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

这段代码负责计算并登记数值，没有检查进程实际绑定的端口，也没有在转换后验证范围。配置校验可以明确要求单一有效值，并在失败时给出启动错误；这种行为比静默使用错误地址更方便查到是哪一份启动配置有问题。

做双实例验收时，给每条日志附加同一套实例标识，分别记录配置值、绑定结果、登记值。即使两个进程的日志都出现了就绪字样，服务也可能收到其中一个实例的错误登记。以实际监听和登记作为检查点，更容易分辨问题发生在引擎绑定端还是配置转交端。

## 把例子写在一张对照表里

比较无覆盖值、大小写不同的键名、互不相同的两个实例配置。每次只记录本机监听值和平台登记值，无需尝试连接其他系统。若两边数字不同，应沿配置到登记的路径查；若一致，再检查分配给客户端的是不是本次测试的那个游戏会话。

## 对读位置

课程字幕定位到第 04 章第 006 节 08:38 的命令行端口解析、第 007 节 03:41 的进程登记。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
