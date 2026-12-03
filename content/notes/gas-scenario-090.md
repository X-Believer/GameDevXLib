---
title: "主机冲刺正常，远端启停时为什么总被拉回？"
subtitle: "CharacterMovement 的移动命令有自己的压缩标志和预测回放。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UpdateFromCompressedFlags GetCompressedFlags"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · UpdateFromCompressedFlags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L47"}, {"label": "GDCharacterMovementComponent.cpp · GetCompressedFlags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L103"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-089", "gas-scenario-091", "gas-7"]
interviewScenario: "远端客户端按下冲刺后先加速，片刻又回退一截。主机不容易复现。你会在客户端和服务端各打印哪一组信息？"
---

## 知识点

CharacterMovement 的移动命令有自己的压缩标志和预测回放。GAS 管属性和能力，本例冲刺意图也要能在服务器重算同一笔移动时被读取。

## 参考回答

串起 SetMoveFor、GetCompressedFlags 和服务端 UpdateFromCompressedFlags，打印同笔移动时间戳的冲刺与 ADS 位和双方 GetMaxSpeed。若本地位为真而服务器从未读到，优先核对 FLAG_Custom_0 的写读映射；位一致后检查 ASC 的 MoveSpeed 或眩晕状态。用专服加入模拟延迟复测两套原因。

![冲刺与瞄准位要在保存移动、网络传输和纠正重放链上匹配。](/labs/gas-scenarios/saved-move.svg)

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L53-L55)。

```cpp
// 收包端从压缩位恢复冲刺和瞄准请求，位定义须和发送端对应。
//It basically just resets the movement component to the state when the move was made so it can simulate from there.
RequestToStartSprinting = (Flags & FSavedMove_Character::FLAG_Custom_0) != 0;
```

## 追问

如果换用了另一个插件也占用 FLAG_Custom_0，如何验证冲突而不凭时间猜测？
