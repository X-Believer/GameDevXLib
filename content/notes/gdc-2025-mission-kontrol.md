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

**阅读依据**　通读 Etienne Palmer-Campbell 公开的 59 页大会 PDF，包括逐页讲述备注、播放演示的提示及最后的问答转场。正文页码按 PDF 页序计。演示动作依据讲者写下的说明，现场即兴表述和观众问答需另查录像。示例工程使用 UE4，文中架构以讲者展示的版本为准。[大会 PDF](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf) · [大会录像](https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing)

## 为什么训练模式的输入回放还不够

《Mortal Kombat 1》一次角色交互可能同时触发动画、布料、特效、音效和过场。有的角色有上百招，开发中的出招表还可能滞后。美术师要调一处布料异常，首先得有人选对角色、站到正确距离、以准确时序打出招式。训练模式确实能重放输入，录下第一次成功仍要靠熟手。讲者以 Conan 的复活为例，光能执行招式还不够，工具也要把游戏放进可触发复活的状态。原先要协调两个人的工作，才有机会由正在改资源的人独立完成。[讲稿第 10–19 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=10)

## 招式表应当问哪台机器

第一版的动作很小：工具连接游戏，向正在运行的实例索取当前角色的招式表，在 Slate 窗口列出，供开发者选择并请求执行。游戏端的调试适配器能访问玩法 API，并随零售构建排除；工具端适配器负责连接与收发。这个方向有一个直接好处：换分支、角色或平台后，窗口展示的是这台实例此刻报告的动作。演讲后半段特别指出，清单由游戏返回，工具侧没有扫描一份磁盘资源来猜。[架构图及备注，第 24–28 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=24) · [第一版演示说明，第 45–46 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

团队从 Session Frontend 往下查：Widget Reflector 帮助定位 Slate 实现，Messaging 提供消息端点，Session Services 提供已有的实例发现和活动会话管理。为了控制连接交互，他们另建 Fight Browser。以后别的调试工具也要用同一条连接时，要么依赖战斗工具，要么挤进它的插件。作者回头建议先试已有的 Session Browser。另一个容易误读的决定是独立宿主：团队确实避开了改写 Session Browser，却为让 UnrealFrontend 加载插件改了宿主构建目标，并隔离对 Editor 模块的依赖。这是两次作用范围不同的选择。[讲稿第 29–43 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=29)

## 缺陷单需要带走哪些东西

QA 先提出双人同时执行、逐帧推进。推广到更多工种后，工具又能把动作、等待和状态复位串成脚本。两人同时跳起互踢，靠手工很难稳定重复，脚本却能导出 JSON，直接附到缺陷单。导入时要核对角色与设置；角色加载以后，游戏才有对应数据可供查询。另一个演示稍微改变双方初始距离，Ghostface 撞上冰分身的反应就会变化。对布料或特效排错来说，“两个人按过哪些键”遗漏了决定结果的空间条件。[讲稿第 45–53 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

## 搬到自己的 UE 项目要验收什么

**本站练习**　在开发构建做一个双角色攻击复现，规定两人的位置、朝向、使用技能以及输入相差的模拟帧数。先让一位没写过战斗代码的同事从空场景导入，确认能复现同一次命中；再换成不同角色，观察工具能否说明前置条件哪里变了。分别记录从收到问题到首次复现所需时间，以及十次重放得到同一结果的次数。第一项检验工作流，第二项检验动作和初始状态是否描述充分。讲者最后展示的批量冒烟测试也建立在可复用的单个脚本上。[讲稿第 54–58 页](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=54)
