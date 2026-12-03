---
title: "Why do hosts and guests take different paths from the same Return to Menu button?"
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

A guest can leave while the host continues running the match. A listen host leaving also has server-side cleanup to perform. The same Return button therefore has two successful exits.

## Determine the role after completion

If session destruction fails, the implementation re-enables the button. After success it looks for the authoritative GameMode in the current world. When that object exists, it calls `ReturnToMainMenuHost`; otherwise it uses the player controller's client return path. The menu does not need to infer the role from the button label or from which screen opened it. [Session destruction and host/client return paths](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110)

## Include cancel and reopen in the test

`MenuSetup` adjusts input focus and subscribes to session destruction. `MenuTeardown` removes the widget, restores game input and removes the associated button and subsystem bindings. Open, cancel, reopen and leave once on the host and once on a guest. Check that one completion causes one return and that an injected failure permits a retry. The full experience of the remaining players still needs a networked match test. [Setting up the return menu](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44) · [Removing button and subsystem bindings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69)

## Where to follow along

In *More Multiplayer Features*, lesson 1 covers destruction bindings near 19:50 (captions through 26:38), and lesson 2 covers opening the menu and leaving near 05:39 (through 18:55).
