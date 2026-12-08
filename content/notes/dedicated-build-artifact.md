---
title: "交付专用服务器给同事，应交编译目录，还是完成打包的归档？"
subtitle: "围绕个人项目的 BuildCookRun 脚本，辨认目标程序、已处理资源和最终输出位置。"
kind: "课程对读"
group: "Dedicated Servers · 构建交付"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "UAT BuildCookRun Cook Stage Archive Win64 Dedicated Server 打包"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"归档路径、工具和服务器打包参数","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11"},{"label":"构建目标使用的模块","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

在本地 IDE 里把专用服务器拉起来，只能说明这套配置在当前开发机上跑得通。开发机通常装有完整编辑器，本地也留存着大量未随中间编译产物一同分发的资产与依赖库，而同事或测试机往往并不具备这些环境。当团队需要把可运行的服务端交出去时，直接拷贝局部编译输出容易缺少运行所需的烹制内容；相比之下，通过一套统一脚本把构建、烹制（Cook）、暂存（Stage）和归档（Archive）串联起来，才能为交付物划定清晰的范围。

<span id="顺着打包参数定位交付边界" aria-hidden="true"></span>

## 从构建脚本参数追踪归档边界

在这个项目的工程实践中，完整打包流程收拢在单份构建脚本里，使输出范围有迹可循。脚本先从项目目录推导出对应的工程文件，显式指定服务器目标（Server Target），并以 Win64 Development 配置执行构建。在参数层面，脚本传入了 `server` 与 `noclient` 选项，同时开启资源烹制与打包步骤，最终将整合后的产物输出到支持通过参数覆盖的归档目录中。

此外，脚本会将 UAT 的退出码原样抛给外层调用方，方便 CI 或其他自动化系统直接依据返回状态判断本次执行是否成功。需要注意的是，脚本中配置的引擎安装路径写死了作者本机的固定目录，如果要在其他构建机上复用该脚本，应当先核对目标机器的引擎安装布局。[归档路径、工具和服务器打包参数](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11) [构建目标使用的模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14)

拿到归档目录后，还要避免一个常见误区：目录存在并不代表眼前就是刚刚生成的最新构建。如果之前跑过构建流程，输出路径下可能还残留着同名旧文件。因此，在整理交付记录时，建议同步记下本次构建的退出码、产物文件的最后修改时间、所选的目标配置以及作为启动入口的可执行文件名。正式向团队发布或上传前，可以在一套干净的独立环境中解压该归档，检查服务器进程能否顺利拉起预期地图，并观察它是否持续输出运行日志。

<span id="将问题划分到各自阶段" aria-hidden="true"></span>

## 按阶段拆分构建与运行期异常

当交付或构建环节出现卡点时，可以沿着脚本串联的各个阶段逐步缩小排查范围，而不必仅凭单一现象下定论：

*   **找不到服务器目标：** 优先比对 Server Target 名称与项目模块配置。两者分别对应构建目标与模块，并不要求字符串完全一致，如果构建阶段提示目标缺失，可以先核对这两处的命名与声明是否匹配。
*   **可执行文件存在但加载不到关卡：** 此时程序二进制文件本身已生成，问题多半出在资源侧，可以重点检查 Cook 阶段的输出以及最终打包进归档的内容是否完整，不要仅凭主程序文件存在就默认相关地图资源已经包含在内。
*   **UAT 显示执行成功但流水线仍拿到旧包：** 建议优先排查归档输出路径与上游流水线的产物筛选步骤，确认自动化任务拾取的确实是本次更新后的归档目录。

需要说明的是，本文的工程步骤梳理完全基于代码库中已提交的构建脚本，并未实际在云端进行部署，也未触发新的构建验证。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间轴与代码对照位置

如果希望结合原始视频演示与提交记录进行核对，可以参考以下节点：课程字幕第 02 章第 007 节 03:41 处讲解了服务器目标名的配置，第 04 章第 008 节 03:06 处演示了打包输出目录的设置；相关的脚本源码固定在 Shuyang Xing 的个人学习提交 `79b3193` 中。
