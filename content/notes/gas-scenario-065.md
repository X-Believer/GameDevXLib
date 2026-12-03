---
title: "两台客户端一个锁 30 帧、一个锁 120 帧，为什么手柄转向速度不同？"
subtitle: "每帧输入的鼠标位移与持续摇杆偏转的单位不同。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::TurnRate"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultInput.ini · AxisName=\"TurnRate\",Scale=1.000000,Key=Gamepad_RightX", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultInput.ini#L143"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::TurnRate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L70"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::Turn(float Value)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L214"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-064", "gas-scenario-066", "gas-11"]
interviewScenario: "迁移输入映射后，在相同灵敏度下按住右摇杆一秒，两台机器转过的角度不同，鼠标手感却近似正常。怎样先把本地输入误差与网络显示误差分开？"
---

## 知识点

每帧输入的鼠标位移与持续摇杆偏转的单位不同。对后者按时间积分，才能让相同持续时间产生近似一致的角位移。

## 参考回答

DefaultInput.ini 把 MouseX 送给 Turn，把右摇杆 X 送给 TurnRate。前者直接传值，后者乘 BaseTurnRate 与 DeltaTimeSeconds。先在拥有端记录映射名、输入序列、帧间隔和控制器累计偏航，再比较观察端的角色朝向。用相同一秒的恒定摇杆输入和相同总鼠标位移分开复测，检查迁移后是否把两者接到了同一处理函数。

## 追问

如果拥有端两档帧率的角度一致，观察端仍呈阶梯状，你会把测量点移到哪里？
