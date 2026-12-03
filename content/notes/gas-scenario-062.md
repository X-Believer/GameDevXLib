---
title: "新客户端与旧服务器混跑，状态标签为何只有跨版本时异常？"
subtitle: "Fast Replication 对标签使用共享的网络映射，两端必须具有相同的完整标签清单。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation the same list of AGDPlayerState::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · FastReplication=True", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L5"}, {"label": "README.md · the same list of `GameplayTags`", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L425"}, {"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-061", "gas-scenario-063", "gas-11"]
interviewScenario: "本地同版本双人测试正常，部署时更新了标签表的客户端接入上一版专服，同一个状态却出现不一致。应先验证什么？"
---

## 知识点

Fast Replication 对标签使用共享的网络映射，两端必须具有相同的完整标签清单。共享源码中的一个名字一致，并不能证明打包后的两份字典一致。

## 参考回答

项目配置启用了 FastReplication，README 明确要求客户端与服务器的标签列表相同。先把两端构建号、配置和最终加载的标签表对应起来，再对同一个 Stun 状态分别记录权威端和接收端的查询。用旧对旧、新对新、新对旧三组区分内容差异和普通丢包。若要支持分批发布，建议在入口检查兼容版本，并用成对构建验证。

## 追问

为什么只比较 CommonlyReplicatedTags 中的三个常用标签，还不足以放行混合版本？
