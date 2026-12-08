---
title: "Why the Same Return to Main Menu Button Takes Different Exits for Host and Guest"
subtitle: "The result of session destruction determines whether to retry. Network role determines how to return to the menu."
kind: "课程对读"
group: "Blaster · Returning to Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster DestroySession ReturnToMainMenuHost ClientReturnToMainMenu delegate cleanup listen host"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Setting up the return menu", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44"}, {"label": "Removing button and subsystem bindings", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69"}, {"label": "Session destruction and host/client return paths", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

In a networked match, the same pause menu typically serves both the listen host and regular guests. Although both players click the exact same Return to Main Menu button, their departures carry different responsibilities: when a guest leaves, the host continues running the match world; when a listen host ends the session, server-side cleanup must also be handled. Consequently, a successful session destruction cannot unconditionally execute a single local return command.

<span id="determine-the-role-after-completion" aria-hidden="true"></span>

## Determining the Exit Path After Completion

In this implementation, role routing happens inside the session destruction completion callback rather than in the UI layer. Because the branch occurs only after the destruction outcome is confirmed, the menu does not need to infer the player's role from the button label or from which screen opened it.

Once the callback fires, the logic proceeds through three steps:

1. **Verify the destruction result**: If session destruction fails, the code re-enables the return button so the player can try again.
2. **Query the authoritative mode**: On success, the implementation checks for the authoritative `GameMode` in the current world.
3. **Trigger the appropriate return**: When that `GameMode` object exists, it calls `ReturnToMainMenuHost` to handle the host exit; otherwise, it falls back to the player controller's client return path. [Session destruction and host/client return paths](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110)

<span id="include-cancel-and-reopen-in-the-test" aria-hidden="true"></span>

## Testing Cancel-and-Reopen Paths and Course References

Beyond the exit branches themselves, proper lifecycle cleanup is essential to prevent duplicate triggers. During initialization, `MenuSetup` adjusts input focus and subscribes to session destruction notifications. Conversely, `MenuTeardown` removes the widget, restores game input, and clears the associated button and subsystem bindings. [Setting up the return menu](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44) · [Removing button and subsystem bindings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69) If testing never covers repeatedly toggling the menu, lingering widgets or duplicate subscriptions are easy to miss.

To verify stability, run a sequence of opening, canceling, reopening, and leaving once on the host and once on a guest. Confirm that a single completion event triggers only one return action, and that an injected failure leaves the UI ready for a retry.



## Where to Follow Along

For reference in *More Multiplayer Features*, lesson 1 covers session destruction bindings near 19:50 (with captions running through 26:38), while lesson 2 walks through opening the menu and leaving near 05:39 (through 18:55). Keep in mind that validating the full experience of the remaining players after someone exits still requires a networked match test.
