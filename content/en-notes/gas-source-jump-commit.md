---
title: "The Jump Ability Already Ended, So Why Does the Debugger Still Hit Jump?"
subtitle: "Please compare with the example of NonInstanced to distinguish between the skill lifecycle and C++ control flow."
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine", "gas", "source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 CommitAbility EndAbility NonInstanced Jump"
status: "固定版本源码走读与控制流推演"
sources: [{"label": "Jumping Strategies and Activation Paths", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L8-L39"}]
---

When debugging a jump implementation in Unreal's Gameplay Ability System, placing one breakpoint inside the failed `CommitAbility` branch and another right before `Jump()` can result in both breakpoints firing on a single Jump input. The first hit confirms that the ability commit failed, while the second reveals that execution continued straight toward the movement call even after `EndAbility` ran.

<span id="read-down-from-a-failed-commit" aria-hidden="true"></span>

## Tracing Execution Down From the Failed Commit Branch

In this sample, the constructor configures the jump ability as `NonInstanced`. During activation, the code first checks whether it is running with authority or holding a prediction key before attempting `CommitAbility`.

When that commit fails, the failure branch calls `EndAbility` to close out the current activation. However, the character cast and the `Jump()` call remain inside the exact same outer conditional block. Calling `EndAbility` updates the ability's lifecycle state, but it does not exit the C++ function on its own—unless the failure path explicitly returns, control flows right through to the character cast.

<span id="marking-beside-the-two-return-points" aria-hidden="true"></span>

## Control Flow Indentation and Verification Baseline

Stripping away the activation arguments and role transitions, the simplified outline of the original project flow shows directly from its indentation why the final line remains reachable after a failed commit:

```cpp
if (!CommitAbility(/* arguments for the current activation */)) {
    EndAbility(/* end this activation */);
    // There is no return here, so execution can still reach the following call.
}
Character->Jump();
```

When verifying this behavior, log ability activation and commit success as two separate observations rather than relying on visual feedback alone. If activation succeeds while the commit fails, the key check is whether control still reaches `Jump()`. Whether the character actually leaves the ground also depends on the character's current movement state, meaning a screen-only check can easily miss a request that still went through. Because this conclusion comes from a source trace, runtime verification still belongs in the relevant play mode.

<span id="how-to-answer-interview-follow-up-questions" aria-hidden="true"></span>

## Minimum Fix and Troubleshooting Order

If the design requires action requests to fire only for successfully submitted jumps, the minimum code change is to return immediately after ending the ability in the failure path.

Once updated, test across three distinct scenarios—successful submission, failed submission, and correction of existing predictions—while recording both the number of action requests and the lifecycle callbacks. When diagnosing similar symptoms, verify the game rules and control flow first before adjusting network prediction settings, as both issues can show up on screen as a single redundant jump.
