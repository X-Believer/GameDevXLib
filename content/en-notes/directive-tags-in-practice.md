---
sourceAuthors: ["Unreal Directive", "Dan Kestranek", "Epic Games"]
title: "Whose gameplay tags does GAS check when an ability activates?"
subtitle: "Analyzing the Gameplay Tag Patterns and samples of Unreal Directives, examining the targets and timing of the testing tags with stun and firing."
kind: "教程精读"
group: "Unreal Directive"
categories: ["engine", "authors"]
status: "原文与 UE 5.3.2 实测"
keywords: "GameplayTag ActivationBlockedTags CancelAbilitiesWithTag Enhanced Input CommonUI"
related: ["gas-3", "unreal-directive"]
sources: [{"label": "Unreal Directive · Gameplay Tag Patterns", "url": "https://unrealdirective.com/resources/gameplay-tags/patterns/"}, {"label": "GASDocumentation · Gameplay Tags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt"}, {"label": "Epic Games · FGameplayTagContainer - Level Matching and Exact Matching", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/GameplayTags/FGameplayTagContainer"}]
---

The exercise follows a character firing and receiving a disabling effect. Gameplay Tags are hierarchical names a project assigns to actions, states or events. A character can own a state tag, while an ability can carry a tag that identifies its kind. Start by asking who holds the tag and when the query runs.

The exercise follows a character firing and receiving a disabling effect. Gameplay Tags are hierarchical names a project assigns to actions, states or events. A character can own a state tag, while an ability can carry a tag that identifies its kind. Start by asking who holds the tag and when the query runs.

## Split a Dizziness into Two Moments

When a character is charging and experiences dizziness, there are typically two requirements in design: the ongoing charge must be interrupted, and pressing the charge button afterward cannot restart it. The first requirement involves finding and canceling any active skills; the second requires checking the owner's status every time the skill is activated afterward. If only the second requirement is implemented, the character will exhaust the skill they were just using when experiencing dizziness. [GAS: ability blocking and cancellation](https://unrealdirective.com/resources/gameplay-tags/patterns/)

Draw skill tags on paper, as well as the tags currently owned by the character, and the tags granted during the skill's execution. Also, indicate the timing for the triggers for the arrows. By checking these configurations, it becomes clear whether a status is being added to the character, or whether a skill is being categorized as something that can be canceled. The former is related to the duration of the status, while the latter is related to the definition of the skill. The names of the configurations should be based on the engine version corresponding to the project.

## Input, presentation, and rules each have their own perspectives.

The article also discussed assigning Enhanced Input actions to skills by tag, identifying interfaces using the CommonUI layer, and animating properties driven by tag changes. By combining these three aspects during debugging, it is possible to record whether input actions are triggered, whether ASC allows activation, and whether visual and auditory prompts appear. The mere appearance of a button lit up indicates that the interface has received input, but confirmation still requires checking the rules through skill activation callbacks. [Enhanced Input, CommonUI, and Animation sections](https://unrealdirective.com/resources/gameplay-tags/patterns/)

## Debugging revealed the parent tag; was it actually added to the container?

The project only added `State.Debuff.Stun` to the character. The status bar wants to recognize any debuff, and the stun prompt only concerns this one type. Two places can reference the same container. When troubleshooting, first determine the query direction, then decide whether to match the parent level. The following is a minimal example written by our team for the project tags, which needs to be executed after the tag dictionary is loaded. [Project Tagging and Hierarchical Naming](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt) · [Epic's Container Query Definition](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/GameplayTags/FGameplayTagContainer)

```cpp
const FGameplayTag Stun = FGameplayTag::RequestGameplayTag(FName(TEXT("State.Debuff.Stun")));
const FGameplayTag Debuff = FGameplayTag::RequestGameplayTag(FName(TEXT("State.Debuff")));
FGameplayTagContainer Owned(Stun); // Only the child tag is explicitly present.

const bool bShowDebuff = Owned.HasTag(Debuff);           // true: the child tag satisfies a query for its parent.
const bool bExplicitDebuff = Owned.HasTagExact(Debuff);  // false: the container does not explicitly hold this parent tag.
const bool bExplicitStun = Owned.HasTagExact(Stun);      // true: the specific state is present.
```

| Explicit container placement | Search for parent levels | Exact Parent Hierarchy Search | Chase Level | Exact Sub-level Search |
| --- | --- | --- | --- | --- |
| Only Dizzy Tag | yes | no | yes | yes |
| Only negative parent tags | yes | yes | no | no |
| Both the father and the son explicitly joined | yes | yes | yes | yes |

The 12 values in the table were reviewed in UE 5.3.2 (build 29314046) using the blueprint library to call the native tag container. The sub-tags used the sample project configuration; three containers exported 1, 1, and 2 explicit entries, respectively. The query order in the original JSON was sub-level general, sub-level precise, parent-level general, and parent-level precise. To replicate this, download the script to a writable directory in a project where the Python Editor Script Plugin is enabled and `State.Debuff.Stun` is registered. Run the script via the editor's "Execute Python Script" option, and the results will be saved in `result.json` next to the script. [Actual measured raw data](/labs/ue53-tag-hierarchy.json) · [UE Python Replay Script](/labs/ue53-tag-hierarchy.py)

The second line refers to the questions worth asking during an interview. Knowing that a character has "some kind of debuff," more specific evidence is needed to activate the dizziness icon. The third line explains another apparent contradiction: whether a precise parent query can return true depends on whether the parent tag has been modified elsewhere. When troubleshooting the UI, record both the explicit tags in the container and the query parameters separately.

## Comparative Practice

Configure the hero with a rechargeable skill and a persistent stun effect. Both clients should observe once each: the state applied before recharging, the state applied during recharging, and pressing the button again at the end of the duration. Record the count of character status tags, the number of active skills, skill cancellation events, and interface prompts. If two stuns overlap, remove one source separately to check if the remaining sources can continue to block the activation. This experiment distinguishes between persistent rules, single events, and client behavior, and is yet to be tested in a target project.
