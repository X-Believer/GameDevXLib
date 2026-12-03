---
title: "Why does the HUD start a three-second sprint cooldown at twelve seconds?"
subtitle: "Trace a mismatch between a cooldown tag and its displayed duration in GASDocumentation. A UE 5.3.2 PIE experiment separates effect classification, tags actually granted to the character and overlapping timers."
kind: "面试题"
group: "项目追问"
categories: ["engine", "gas", "source"]
keywords: ["GAS", "Gameplay Ability System", "GASDocumentation", "cooldowns", "Cooldown", "dash", "HUD", "AsyncTaskCooldownChanged", "GrantedTags", "AssetTags", "GetByIndex", "OwningTagQuery", "NewOrRemoved", "GameplayEffect", "GameplayTag", "UE 5.3.2", "PIE"]
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "项目源码与 PIE 实测"
related: ["gas-3", "gas-5", "gas-11"]
sources: [{"label": "GASDocumentation · Matching, time queries and broadcasts in the cooldown listener", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L133"}, {"label": "GASDocumentation · Remaining cooldown time and HUD start/end notifications", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-tr"}, {"label": "Epic · Querying remaining time and duration for active effects in UE 5.3", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3"}, {"label": "Epic · Gameplay Tag change events in UE 5.3", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/RegisterGameplayTagEvent?application_version=5.3"}]
---

## Interview question

Dash has a 3-second cooldown. A separate support effect lasts 12 seconds and does not restrict Dash. Both take effect in the same frame. The UI receives a notification labeled “Dash” with a duration of 12 seconds, then receives “Dash ended” after about 3 seconds. There is one player and one HUD subscription. Which values would you log, and which line would you change first? If both effects really did block Dash, which timer should the icon show?

## A possible answer

Inside a single invocation of `UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback`, log the matched cooldown tag, the tag used to query remaining time, the new effect handle and the tag and seconds finally broadcast. The project filters effects by the watched tag and uses that tag in its broadcast, yet queries time using the effect's **first granted tag**. If the 3-second effect grants the support marker first and the Dash cooldown second, the query can also match the separate 12-second effect with the same support marker. The UI receives the right label alongside another effect's time. [Callback implementation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L95)

First, query with the `CooldownTag` matched in this iteration. Then apply the team's rule for distinguishing an effect that blocks Dash from one merely classified as Dash-related. If two independent effects grant the same blocking tag, the default cooldown check waits for that tag to disappear. Select the effect with **the longest remaining time right now** and take the total duration from that very same effect when drawing progress. Showing only the most recently added handle can hide a continuing restriction. [How the project chooses a time](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L106-L133) · [Epic on the query result](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3)

## One notification, two paths for the tag

The local working directory is named GASShooter. The repository is **tranek/GASDocumentation**, whose author uses this node to update the Meteor cooldown on the sample HUD. Dash, its support effect and the combinations tested here belong to the independent experiment. This excerpt retains the lines relevant to diagnosis, omits the network-role branches and adds comments for this article. [Meteor HUD usage in the README](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-listen) · [Project implementation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L80)

```cpp
if (AssetTags.HasTagExact(CooldownTag) || GrantedTags.HasTagExact(CooldownTag))
{
    // A match means a watched tag was found. It does not place that tag at index 0 of GrantedTags.
    FGameplayTagContainer CooldownTagContainer(GrantedTags.GetByIndex(0));
    GetCooldownRemainingForTag(CooldownTagContainer, TimeRemaining, Duration);

    // Excerpt from the Authority branch. The tag comes from the outer loop, and the two time values come from the query above.
    OnCooldownBegin.Broadcast(CooldownTag, TimeRemaining, Duration);
}
```

If each effect grants just one tag, the two tag values always match and a test can easily miss the discrepancy. Printing only `CooldownTag` in the receiving Blueprint also looks correct. Keep the same two tags on the same 3-second effect. Change only which one appears first in the experiment, then compare the node's broadcast against an independent query for the intended tag.

## Measurements in UE 5.3.2

The standalone single-player PIE test created an authoritative Actor, an ASC and one original project listener watching `Probe.Cooldown.Dash`, shortened to **Dash** below. It first applied a 12-second **Marker** effect sharing `Probe.Support.Marker` with the later test effects. Both observations for each check were taken in the same game frame. The test also asserted that the first resolved tag matched the one shown in the table. Production logic should look up a tag by its meaning.

| Cooldown GE applied in the same frame | Begin broadcast: tag and seconds remaining | Independent Dash query | Character's Dash count |
| --- | --- | ---: | ---: |
| 3 seconds, grants Dash | Dash, 3.000 | 3.000 | 1 |
| 3 seconds, grant order Dash then Marker | Dash, 3.000 | 3.000 | 1 |
| 7 seconds followed by 3 seconds, each granting Dash | Second broadcast: Dash, 7.000 | 7.000 | 2 |
| 3 seconds, grant order Marker then Dash | Dash, 12.000 | 3.000 | 1 |

The fourth row ran until natural expiry. Two independent editor processes observed Dash disappear after 3.003 and 3.015 seconds of game-world time. The listener sent one Dash End event, the Dash count fell to zero and the 12-second Marker's handle remained valid. The end callback follows its own path: the node subscribes to the watched tag with `NewOrRemoved` and broadcasts End when the callback reports `NewCount == 0`. A timer can start from the wrong set of effects yet still end when the correct tag disappears. [Registration and end condition](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L19-L27) · [End broadcast](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L97-L103) · [Epic on tag events](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/RegisterGameplayTagEvent?application_version=5.3)

The third row tests a different case. While both effects are active, imagine granting a reward that removes the 7-second effect early. The remaining restriction immediately becomes 3 seconds. Manually removing the longer effect produced no new Begin or End. Removing the shorter effect then produced one End. A UI that caches its start value and counts down locally can recognize the eventual end yet show stale information in between. If early removal must appear in the UI, requery when an effect is removed. Use the blocking tag and remaining effects to decide whether the display should reach zero.

## Why can a Dash query still show 5 seconds too many?

UE 5.3.2 has another behavior that is easy to misread from the API name. In the installed engine's `GameplayEffect.cpp`, `FGameplayEffectQuery::Matches(const FGameplayEffectSpec&)` puts **both the spec's Asset Tags and its Granted Tags in the candidate container** before matching `OwningTagQuery`. A Dash classification on the effect does not establish that the character received the Dash tag. Epic's ASC query returns active effects that meet the supplied condition. Its implementation determines what counts as a match. [Epic's query API](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3)

Start a separate run without the earlier Marker. Classify an 8-second effect as Dash with `AddDynamicAssetTag(Dash)`, but make it grant only Marker. The original node still broadcasts a Dash Begin with 8.000 seconds, while the character's Dash count is **0**. Now apply a genuine 3-second cooldown that grants Dash. The character count becomes **1**. Even when keyed by Dash, `MatchAnyOwningTags` still returns a longest remaining time of **8.000**. Requiring candidates to actually grant Dash yields **3.000**. Removing the real cooldown produces one End. Removing the classification-only effect afterward produces no further End.

Suppose the team defines a Dash blocker as a finite-duration effect that grants the exact Dash tag. In addition to checking `GrantedTags.HasTagExact(CooldownTag)` in the Begin branch, use that same condition in the time query. The excerpt below adapts the tested query and accepts `CooldownTag` from the caller. It covers independent, finite-duration effects that remain active throughout. Hierarchical tag matches, temporary inhibition and infinite durations each need explicit matching and display rules.

```cpp
FGameplayEffectQuery Query;
Query.CustomMatchDelegate.BindLambda([CooldownTag](const FActiveGameplayEffect& Effect)
{
    FGameplayTagContainer Granted;
    Effect.Spec.GetAllGrantedTags(Granted);   // Inspect the tags actually granted.
    return Granted.HasTagExact(CooldownTag); // An 8-second effect that only uses the tag for classification does not qualify.
});
const auto Candidates = ASC->GetActiveEffectsTimeRemainingAndDuration(Query);
// Choose the candidate with the most time remaining and use that same candidate's total duration for the progress bar.
// An empty result means no matching effect was found. It cannot start a timed Begin event.
```

## Interview follow-ups and self-check

1. **A 7-second cooldown is already 6 seconds old when a fresh 3-second cooldown begins. Which values belong on the progress bar?** The pairs (remaining, total) are (1, 7) and (3, 3). Use (3, 3). Taking the two maxima independently yields (3, 7), which describes neither effect.
2. **Does a UI End notification prove that Dash will succeed?** The engine's default `UGameplayAbility::CheckCooldown` fails this check while the ASC has the ability's cooldown tag. Once the tag disappears, resources and other activation requirements still need checking. This experiment measured the node, effects and timing in an authoritative single-player session. It did not attempt an ability activation or measure network latency.
3. **Why does the author watch for a tag to disappear instead of ending on removal of any one GE?** Multiple effects can supply the same tag. The README also describes network prediction: server reconciliation may remove a locally predicted effect while the character remains on cooldown. Decide whether the UI needs to know “does this effect still exist?” or “is this action still restricted?” before choosing its timing and end signals. [README on replacing predicted effects](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-listen)

To reproduce the experiment, build the Win64 / Development Editor target `CooldownProbeEditor` with UE 5.3.2. Open `CooldownProbe.uproject` and run `GameDevX.CooldownQueryKey` under Automation in Session Frontend. Filter for `PROBE` to see the original node's broadcasts, independent query results and tag counts. The package includes the original project listener, its MIT license and the experiment's source. [Download the standalone test project (ZIP)](/labs/ue53-gas-cooldown-repro.zip)
