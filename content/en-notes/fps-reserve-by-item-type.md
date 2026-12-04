---
title: "Why should the HUD count stay put when you pick up supplies for a different item?"
subtitle: "Use a per-type resource ledger and a current HUD snapshot to keep pickups, equipment changes and reloading consistent."
kind: "课程对读"
group: "FPSMultiplayer · 资源与界面"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "ReserveAmmoMap GameplayTag: Resource Inventory HUD Notifications, Multiplayer Games, Conservation of Quantity"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Update reserves by type and decide whether to refresh", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183"}, {"label": "How does one transfer values during a single loading process?", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154"}, {"label": "Reading inventory of the corresponding type during switching", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

The player currently holds A, which is a resource that can only be used by B. The interface also displays the quantity of A, making it easy for the player to assume that the pickup attempt failed. In implementation, it is necessary to separate the "reserves owned by the player" from "the HUD currently displaying which item". This ensures clear feedback based on the actual situation.

Picture A as the equipped rifle and B as a pistol in the inventory. Picking up a box of pistol ammo should add to the pistol’s reserve, while the HUD still shows rifle reserve. After switching to the pistol, the reserve display should reveal the pickup. During the test, record the pickup’s type tag, the corresponding entry in the reserve table, and the HUD value. Record the magazine separately. Those readings can tell you whether the pickup was credited to the wrong type, whether switching failed to refresh the display, or whether two different ammo counts were being compared.

## One table and two readings

On the authoritative object, incoming resources are recorded under the equipment type's Gameplay Tag. A previously unseen type starts at zero. Only an exact match with the current type updates the reserve snapshot and broadcasts a UI change. When the player switches to B, the server reads B's stock from the table. The lookup uses FindChecked, so the equipment's entry must already exist. Include that prerequisite in configuration checks when adding another type. [Updating per-type reserves and deciding when to refresh](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183) · [Looking up stock on equipment changes](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459)

When the loading notification arrives, the authoritative end calculates the remaining capacity and the current reserve. The smaller of the two quantities is transferred from the reserve to the loaded quantity, and then both results are sent to the client. Assuming the capacity is 12, there are currently 8 in the reserve, and after the transfer, it should be 10 and 0; the total for the same type remains 10. The values of other types should not be included in this calculation. [How does one transfer values during a single loading process?](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154)

## Write two lines of expectations for a pickup

First, record the inventory levels of A and B, as well as the current displayed value of A. After picking up B's resources, it is expected that only B's ledger will increase; after switching to B, the current snapshot matches B's ledger. If you want players to receive immediate confirmation when picking up resources, you can additionally display the message "Obtained B's supplies," while continuing to display the current count of A in hand.

## read position

Chapter 07 calculates the transferable amount in Lesson 003 at 08:23 and initializes reserve entries in Lesson 005 at 04:52. Compare the equipment switch in Chapter 06, Lesson 008 at 08:40. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
