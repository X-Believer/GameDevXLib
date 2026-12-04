---
title: "把火球从一号槽移到二号槽，为什么界面会多出一个图标？"
subtitle: "跟随装备成功事件里的新旧槽，分别清理来源位置和刷新目标位置。"
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura OverlayWidgetController 快捷栏 槽位重分配 AbilityEquipped 事件 用户界面"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · HUD 根据新旧槽广播两次","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L110-L125"},{"label":"个人实现 · 技能菜单结束装备操作","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L150-L171"},{"label":"随课提交 · 第 30 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/d7e129e4818fffd8b42f7bf354efc73df1a3a34c"},{"label":"随课提交 · 第 31 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c3050f40952709b4c4f2b89e83bd268eb2d8e92e"},{"label":"随课提交 · 第 32 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/cb0bae2787107c78a3f78e3ca050b3a965536a90"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

仓库里火球已经只有一个输入槽，HUD 却在旧位置留了一份图标。若此时再去“移除多授予的技能”，很可能把正确的数据也破坏了。先确认多出的是一个规格，还是一个过期的界面格子。

这个场景出现在 Aura 的快捷栏。能力组件保存火球所属的输入槽，屏幕下方每个格子则靠事件刷新自己的图标。把已经装备在槽 1 的火球移动到槽 2，可以同时记录能力组件里的当前槽，以及两个格子各自收到的事件。槽 2 亮起只说明它收到了新数据。若槽 1 仍有图标，检查旧格子是否收到带 `PreviousSlotTag` 的清空信息。再选一项从未装备的技能首次放入槽位，确认没有误清其他格子。

## 一次移动会影响两个位置

装备结果同时携带能力标记、最新状态、目标槽以及此前的槽。Overlay 控制器先构造一个代表空能力的资料，把它指向 PreviousSlotTag 并广播；随后再构造携带真实能力和 SlotTag 的资料，刷新目标格。单独更新新槽足以让新图标出现，却无法告诉旧槽该清空。技能菜单有相似的两步，还会结束选槽等待并取消当前选择。[个人实现 · HUD 根据新旧槽广播两次](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L110-L125) · [个人实现 · 技能菜单结束装备操作](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L150-L171)

## 为什么首次装备也需要一个用例？

已装备技能移动时存在有效旧槽；从未上栏的技能通常没有对应的旧位置。这里的控制器仍会发出旧槽资料，订阅者要根据收到的槽位判断是否与自己有关。建议先把火球从空配置放到二号，再从二号移到一号，分别记录两个槽收到的标记和最终图标。若技能树与 HUD 只有一处残留，沿各自订阅者检查，不必首先怀疑服务端数据。

阅读定位为第 30 节中段的占用场景（字幕至 42:03）、第 31 节 03:16 附近的 Overlay 回调（至 09:51）、第 32 节 02:40 附近的图标重新指派（至 07:10）。
