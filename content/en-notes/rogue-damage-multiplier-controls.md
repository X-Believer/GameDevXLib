---
title: "Why Doubling the Damage Multiplier Barely Moves the Health Bar"
subtitle: "The requested health change, scaled damage and actual clamped delta can all have different values."
kind: "课程对读"
group: "ActionRoguelike · 调试工具"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UE console variable DamageMultiplier ActualDelta health clamp damage tuning"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Damage multiplier and default", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10"}, {"label": "Applying the multiplier, clamp and notifications", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65"}, {"label": "Independent AI spawn switch", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

During level debugging, raising the damage multiplier might still leave a training target losing only its final 5 health points. That single observation cannot prove whether the console multiplier failed to apply. To diagnose what happened, you need to log three numbers separately: the raw input, the scaled change, and the actual attribute delta.

<span id="which-number-does-the-health-bar-receive" aria-hidden="true"></span>

## Which Step Shapes the Final Number?

The project's damage multiplier defaults to 1, and only negative health changes pass through that scaling step. The component clamps the resulting health between zero and maximum health before calculating `ActualDelta` as new health minus old health. For example, requesting -10 against a target at 5 health with a multiplier of 2 produces a scaled loss of 20, yet clamping keeps `ActualDelta` at -5. Under the same multiplier, a +10 healing request bypasses the negative branch altogether. The authority updates health and relies on that actual change when notifying listeners and handling death. [Damage multiplier and default](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10) [Applying the multiplier, clamp and notifications](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65)

In the learning implementation, the logic also triggers its rage-change path before checking `CanBeDamaged`. When running a health-only experiment, observe rage separately or read health directly so the two systems do not blur together. The level also provides an independent periodic spawning switch; toggling it off reduces interference from new enemies during testing, though it leaves existing ones active in the level. [Applying the multiplier, clamp and notifications](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65) [Independent AI spawn switch](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83)

<span id="change-one-variable-at-a-time" aria-hidden="true"></span>

## Isolating Variables and Checking HUD Reads

To verify scaling and clamping separately, run two controlled passes. First, apply the exact same negative input from a high initial health under multipliers 1 and 2 to isolate scaling. Next, drop the initial health to 5 and repeat the pair to expose clamping at zero. Whenever the on-screen feedback number disagrees with the health bar, check whether the HUD displays the requested damage or `ActualDelta`, and tag every log entry with the network role that produced it.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Course and Source References

You can cross-reference these rules directly against the course timestamps and repository history: Lecture 15, lesson 3 covers the damage sign convention at 17:24, Lecture 13, lesson 5 covers hit feedback at 03:16, and the source links point to Shuyang Xing’s learning commit `be43c84`.
