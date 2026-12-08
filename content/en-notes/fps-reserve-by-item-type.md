---
title: "Why shouldn't the number in front of you increase when picking up supplies for another gear?"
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

<span id="one-table-and-two-readings" aria-hidden="true"></span>
## Which numbers to watch before and after switching weapons

Picture a player holding a rifle who picks up a box of pistol ammo, only to see the rifle reserve readout next to the crosshair stay put. Rather than assuming the pickup failed, check the pistol's reserve, switch to the pistol, and see whether that readout now reflects what was just picked up. When running this test, record the pickup's ammo type, the corresponding reserve, the rounds inside the magazine, and the HUD readings before and after the switch so you can trace what stayed unchanged and what moved.

<span id="write-two-lines-of-expectations-for-a-pickup" aria-hidden="true"></span>
## Ledger updates on pickup and snapshot alignment on switch

The reason the HUD behaves this way is that tracking stock by type and displaying the active weapon's count serve different roles. Before picking up anything, note the inventory levels of A and B along with A's current displayed value; when B's resources are picked up, only B's ledger is expected to increase while the current count continues to describe A in hand. Once the player switches to B, the current snapshot should line up with B's ledger. If you want players to get immediate confirmation right when they pick up supplies, you can additionally display a message like "Obtained B's supplies" while keeping the current count tied to A in hand instead of overwriting the active readout with another weapon's numbers.

<span id="read-position" aria-hidden="true"></span>
## Authoritative tracking, loading transfers, and reference markers

On the authoritative object, incoming resources are written into a table under the equipment type's Gameplay Tag, starting at zero for a type seen for the first time. The reserve snapshot is updated and a UI change is broadcast only when the type matches the current type exactly. [Updating per-type reserves and deciding when to refresh](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183) Switching to B causes the server to read B's stock from the table using `FindChecked`, which relies on the entry for the new equipment already existing—so include that prerequisite in configuration checks whenever adding another equipment type. [Looking up stock on equipment changes](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459)

When a loading notification arrives, the authoritative end compares remaining capacity against the current reserve, transfers whichever quantity is smaller from the reserve into the loaded amount, and sends both resulting values to the client. In a hypothetical case with a capacity of 12, 8 currently loaded, and 2 in reserve, the values after transfer should be 10 and 0, keeping the total for that same type at 10 while leaving values of other types out of the calculation. [How does one transfer values during a single loading process?](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154)

To cross-check these steps against the course and source material, look at the subtitle timestamps in Chapter 07: Lesson 003 at 08:23 for the transferable amount and Lesson 005 at 04:52 for initializing reserve entries, and compare the equipment switch in Chapter 06, Lesson 008 at 08:40. The source code is pinned to commit eb646e5 in Shuyang Xing's learning repository.
