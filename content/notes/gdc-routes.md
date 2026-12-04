---
year: ""
keywords: ""
title: "GDC 学习路线与项目练习"
subtitle: "按学习目标挑选演讲，把讲者的思路变成 UE 项目里的实验。"
kind: "学习路线"
group: "学习路线"
categories: ["gdc","design"]
status: "学习路线"
sources: [{"label":"GDC Vault 免费目录","url":"https://gdcvault.com/free"},{"label":"GDC 官方视频频道","url":"https://www.youtube.com/channel/UC0JB7TSe49lg56u6qH8y_MQ"},{"label":"Game Developer 的 GDC 采访与报道","url":"https://www.gamedeveloper.com/series/gdc"}]
---

从手头的项目问题选路线。正在做技能联机，就从一个技能的输入、服务器结果和远端反馈开始记录。正在调第三人称手感，就先留下一个能重现视野问题的场景。看完相应演讲，用表里的成果做一次最小验证。

从手头的项目问题选路线。正在做技能联机，就从一个技能的输入、服务器结果和远端反馈开始记录。正在调第三人称手感，就先留下一个能重现视野问题的场景。看完相应演讲，用表里的成果做一次最小验证。

| 学习目标 | 建议顺序 | 可以留下的项目成果 |
| --- | --- | --- |
| GAS 与多人 FPS | Overwatch 架构与 Statescript → 回滚 → Knockout City | 技能的本地、服务器和远端职责表，延迟与丢包测试记录 |
| 战斗调试与回归 | Mission Kontrol → 回滚的分歧检测 | 可复现战斗预设，统一事件日志，拒绝与取消路径的记录 |
| Roguelike 与技能平衡 | Left 4 Dead → Interesting Decisions → Slay the Spire | 遭遇节奏曲线、流派使用数据和一次有版本记录的平衡调整 |
| 第三人称手感 | 50 Camera Mistakes → Overwatch 音频 → ASTRO BOT | 镜头边界测试图、听觉信息优先级和反馈对照录像 |
| UE 渲染评估 | Alpha Point → Fortnite | 目标硬件上的测试场景、配置和帧时间对照 |

每看一场，可以留下四条笔记。第一，团队要解决哪个玩家或生产问题。第二，他们采用方案时依赖哪些条件。第三，方案带来什么成本，作者怎样发现或测量它。第四，你的项目里哪一个最小实验能验证这个想法。这样到面试时，可以用一次自己的实验来解释演讲的价值。

## 更多年份与访谈

GDC Vault 免费目录提供按年份、主题和媒体类型筛选，列表可追溯至 1996 年。更早于本文精读范围的条目，可从这个目录继续查。录像有时比演讲晚几年发布，例如 2019 年的 Spider-Man AI 复盘在 2021 年上传至 GDC 官方频道。引用时以大会会话年份为准。Vault 各条目提供的资源和访问条件可能不同。 [GDC Vault 免费目录](https://gdcvault.com/free) · [GDC 官方视频频道](https://www.youtube.com/channel/UC0JB7TSe49lg56u6qH8y_MQ) · [Game Developer 的 GDC 采访与报道](https://www.gamedeveloper.com/series/gdc)
