---
title: "动画师怎样自己复现只差一帧的格斗问题？"
subtitle: "沿着《Mortal Kombat 1》的测试请求，看 UE 工具从远端招式表走到能跟随缺陷单传递的复现脚本。"
kind: "GDC 精读"
group: "GDC 2025"
year: "2025"
categories: ["gdc","engine"]
keywords: ["Mission Kontrol","Mortal Kombat 1","NetherRealm","Slate","Messaging","Unreal Frontend","战斗调试","自动化测试","复现","Etienne Palmer-Campbell"]
speakers: ["Etienne Palmer-Campbell"]
status: "作者讲稿精读"
sources: [{"label":"GDC 官方讲稿与幻灯","url":"https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf"},{"label":"GDC Vault 录像","url":"https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing"}]
related: ["gdc-2025","gdc-2018-rollback"]
---

## 为什么训练模式的输入回放还不够

美术师在修改《Mortal Kombat 1》的布料穿插时，最怕遇到的并不是资源本身难调，而是根本没法在本地稳定看到那个错误瞬间。在这款格斗游戏里，一次角色交互往往同时牵动动画、布料、特效、音效和镜头过场。面对上百个招式以及开发分支中可能滞后的出招表，要想让布料异常重新出现，必须选对双方角色、站到精确距离，并在分毫不差的时机打出招式。哪怕游戏自带的训练模式支持输入重放，录下第一次成功依然离不开熟手的操作。更复杂的情况像 Conan 的复活机制，光能按出技能还不够，还得先把对局推进到允许触发复活的特定状态。如果缺乏趁手的工具，原本只需改资源的美术师就不得不拉上另一位同事配合操作，把单人修改拖成双人协作。 [讲稿第 10–19 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=10)



## 招式表应当问哪台机器

在讲者展示的 UE4 示例中，第一版 Mission Kontrol 采用主动请求-响应的工作流：工具端连接到正在运行的游戏实例后，按需向游戏索取当前角色的招式表，将其呈现在 Slate 界面中供用户点选，并向游戏发送执行指令。架构上，游戏端的调试适配器负责对接玩法 API（该模块在零售构建中被排除），工具端则专注处理通信收发与界面交互。由于招式数据完全源于所连实例在查询当下的实际返回，而非扫描本地磁盘文件的静态推测，因此一旦切换代码分支、测试角色或目标平台，仍需针对新实例重新发起查询以获取匹配状态。 [架构图及备注，第 24–28 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=24) · [第一版演示说明，第 45–46 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

沿着 UE4 的现有基础设施往下拆解，团队从 Session Frontend 入手，借助 Widget Reflector 定位到对应的 Slate 界面实现，再利用 Messaging 模块建立消息端点，并依托 Session Services 完成实例发现与活动会话管理。不过，为了更精细地掌控连接交互，他们当时没有直接沿用现成组件，而是另起炉灶写了 Fight Browser。这个决定在后期埋下了耦合隐患——当其他调试工具也想复用同一条连接时，要么被迫依赖战斗工具，要么只能把功能全塞进同一个插件里。回顾这段经历，讲者 Etienne Palmer-Campbell 建议后来者优先尝试已有的 Session Browser。另一个容易被混为一谈的决定是独立运行宿主：团队虽然避开了改写 Session Browser，却为了能让 UnrealFrontend 加载该插件而修改了宿主构建目标，并特意隔离了对 Editor 模块的依赖，这两步各自对应着不同的工程影响范围。 [讲稿第 29–43 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=29)



## 缺陷单需要带走哪些东西

随着迭代推进，针对 QA 提出的双人同步行动与逐帧推进需求，工具逐步扩展出动作编排、等待控制与状态复位能力——例如可编排两名角色同时起跳互踢，并将整套序列导出为 JSON 脚本附入缺陷单。在复现环节，开发者导入脚本后需先核对角色与环境配置（如讲者 59 页公开资料第 51 页备注所提及，脚本内置的元数据有助于确认目标角色与设置，演示中也出现了提示需重载正确角色的反馈；第 52 页亦指出，游戏侧必须先完成对应角色的加载，才能提供有效的招式与状态数据）。

而在后续 Ghostface 撞击冰分身的演示案例中，仅仅调整双方的初始间距，受击反应便随之改变。这一现象说明，要稳定复现格斗游戏中的复杂交互，单纯依赖按键输入序列往往并不充分，还必须将空间位置条件与动作触发时序等关键变量一并纳入考量。 [讲稿第 45–53 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)



## 搬到自己的 UE 项目要验收什么

如果想在自己的开发构建中验证这套工作流，不妨设计一个双角色攻击复现练习：明确规定两名角色的站位、朝向、释放的技能，以及双方输入之间相差的模拟帧数。先邀请一位没写过战斗代码的同事从空白场景导入配置，看他能否独立复现出同一次命中；接着替换成其他角色，观察工具能否清晰指出究竟是哪一项前置条件发生了变化。测试过程中可以重点记录两个指标：一是从收到问题单到首次成功复现所耗费的时间，二是连续十次重放中得到完全相同结果的次数。前者衡量的是工具链的工作流效率，后者检验的则是动作序列与初始状态描述得是否足够完备——而讲者最终展示的大规模批量冒烟测试，正是建立在这些可稳定复用的单个脚本之上。 [讲稿第 54–58 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=54)

（注：本文技术细节梳理自 Etienne Palmer-Campbell 公开的 59 页大会演示 PDF，包含逐页讲述备注、演示提示及问答转场记录，文中所涉演示动作均依据讲者书面说明，现场即兴表述与观众问答细节需另查官方录像核对。） [大会 PDF](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf) · [大会录像](https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing)
