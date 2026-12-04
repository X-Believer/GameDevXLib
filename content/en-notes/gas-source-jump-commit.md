---
title: "The ability has ended. Why does the debugger still reach Jump?"
subtitle: "Please compare with the example of NonInstanced to distinguish between the skill lifecycle and C++ control flow."
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine", "gas", "source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 CommitAbility EndAbility NonInstanced Jump"
status: "固定版本源码走读与控制流推演"
sources: [{"label": "Jumping Strategies and Activation Paths", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L8-L39"}]
---

Start after the player has pressed jump. This sample ability attempts to commit before calling the character's jump code. Track both the ability's active state and whether the current C++ function has returned. Those are the two observations needed to make sense of the logs.

Start after the player has pressed jump. This sample ability attempts to commit before calling the character's jump code. Track both the ability's active state and whether the current C++ function has returned. Those are the two observations needed to make sense of the logs.

## Read down from a failed commit

In this UE 5.3 example, the jump skill is set to NonInstanced in the constructor. When activated, the system first checks the authority or prediction key, then calls CommitAbility. If the commit fails, the code calls EndAbility; subsequent character transitions and jumps remain within the same outer branch. EndAbility terminates the skill lifecycle and does not allow the caller to exit the current C++ function.

## Marking beside the two return points

The following is a simplified outline based on the original project flow, with parameters and role transitions omitted. Whether the last line will execute can be determined by simply looking at the indentation.

```cpp
if (!CommitAbility(/* arguments for the current activation */)) {
    EndAbility(/* end this activation */);
    // There is no return here, so execution can still reach the following call.
}
Character->Jump();
```

Let's separate "activation successful" and "commitment successful at execution" into two columns. If both conditions are met, a jump will naturally be requested; if the commitment fails after activation, the current version will also proceed to Jump. Whether the character has left the ground also depends on its movement state, so reaching a breakpoint is more direct than observing the screen. The above is based on source code path judgment, and UE Multiplayer Session is not running this time.

## How to answer interview follow-up questions

If the design requires action requests only for successfully submitted jumps, the minimum modification is to return after the failed path ends. Then, cover three scenarios: successful submission, failed submission, and correction of existing predictions. Record the number of action requests and lifecycle callbacks. First, verify the game rules, and then consider whether network predictions need adjustment; both issues may appear as a single redundant jump on the screen.
