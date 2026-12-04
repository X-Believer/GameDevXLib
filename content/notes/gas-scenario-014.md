---
title: "隔了一段延时再预测施加效果，角色为何像被加成两次？"
subtitle: "一次能力激活的预测键有有效窗口。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation HasAuthorityOrPredictionKey WaitDelay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · HasAuthorityOrPredictionKey", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18"}, {"label": "README.md · concepts-p-windows", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L119"}, {"label": "README.md · WaitDelay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2618"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-013", "gas-scenario-015", "gas-1"]
interviewScenario: "临时移速加成原本在本地预测能力刚启动时施加。把它挪到 WaitDelay 的回调后，客户端先显示加速，服务器复制下来后像又加了一次。怎样确认两边的效果是否属于同一预测？"
---

## 知识点

预测键帮助 GAS 配对本地暂定结果与服务器结果。预测工作依赖有效窗口，延迟任务醒来时已经离开最初的执行作用域。

## 参考回答

样例跳跃的 HasAuthorityOrPredictionKey 检查发生在入口。项目 README 的预测窗口章节指出，普通 WaitDelay 不会替完成回调创建新窗口。分别在客户端和服务器日志里记录能力激活、任务回调、应用效果的预测键与活动句柄。若需要继续预测，可以在合适的网络同步点建立新窗口，再在其有效范围内应用效果。能接受等待的技能则可在服务器应用，由本地先提供表现。

先用即时与延迟各跑一轮，控制同样延迟并给效果、显示更新单独编号。持有两份活动效果与界面播放两次提示，要用不同证据区分。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18-L23)。

```cpp
// 客户端获得有效预测键后可以进入此分支，CommitAbility 仍可能失败。
if (HasAuthorityOrPredictionKey(ActorInfo, &ActivationInfo))
{
    if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
    {
        EndAbility(Handle, ActorInfo, ActivationInfo, true, true);
    }
```

## 追问

为何不能简单把激活时的旧键保存下来，等下一秒原样复用？
