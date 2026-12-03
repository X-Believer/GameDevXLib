---
title: "How does Neverness to Everness make the same shop work on a gamepad and a phone?"
subtitle: "Starting from the cross-platform Q&A of the Phantom Tower Studio, we break a single purchase into business status, screen layout, and specific player gestures."
kind: "开发者访谈"
group: "Unreal Engine · 幻塔工作室"
year: "2026"
categories: ["industry", "engine", "design"]
sourceAuthors: ["Epic Games"]
interviewees: ["Kee Zhang"]
keywords: "Isochain: Neverness to Everness. Huan Ta Studio, UE5, Cross-platform UI, Joysticks, Touch Screens, Layout Density, State."
status: "开发者访谈中的跨平台设计研读"
sources: [{"label": "Epic Games · Kee Zhang Discusses Cross-platform UI and Menu Design", "url": "https://www.unrealengine.com/developer-interviews/crafting-the-urban-open-world-of-nte-neverness-to-everness-with-ue5-across-pc-playstation-5-and-mobile?lang=zh-CN", "interview": {"format": "Public Interview Text", "guest": "Kee Zhang"}}]
---

## One transaction, three input methods

In the interview, producer Kee Zhang explained the cross-platform UI of *Neverness to Everness* by dividing it into several layers. The core business logic is shared across devices, while the interface adjusts the information density based on the screen size. Operations are designed to follow the habits of each platform. An example to illustrate this concept is a fictional store transaction: determining which item is being purchased, whether inventory is sufficient, and how much balance remains after the transaction must be consistent across platforms. Whether players use mouse pointers, joystick focus, or simply tap the screen is another layer of decision-making. The following store example serves to explain the design principles; the actual implementation code of the store is not publicly available. [Producers Discuss Cross-Platform UI and Menus](https://www.unrealengine.com/developer-interviews/crafting-the-urban-open-world-of-nte-neverness-to-everness-with-ue5-across-pc-playstation-5-and-mobile?lang=zh-CN)

## After the layout changes from horizontal to vertical, where should the focus be placed?

Consider an easy-to-miss test case. A player selects the fourth product on a wide screen and then resizes the window, switching the layout from multiple columns to one. If the UI stores the selection as “first cell in the second row,” reflow may move focus to another product. Keep the product's identity instead, then scroll it into view in its new position. On mobile, there is a separate question: after adjusting the quantity or seeing a system prompt, can the player still reach the confirm button? Shared data solves the identity problem, but it does not choose a usable button size.

## Using the same purchase record for cross-platform acceptance

Prepare two identical items, with only enough money for one purchase. On desktop, controller, and mobile devices, perform the following actions: "select the second item, open details, return to the previous screen, and confirm the purchase." Remember the last item IDs and remaining balance after each step. Check if there was any loss of focus, repeated submissions, or incorrect targeting during each operation. The first group of checks ensures that the transactions are consistent, while the second group records the costs involved in each platform. If only the mobile device fails, first determine whether the business call received two confirmations, or if the same button was covered by a pop-up from the previous step.
