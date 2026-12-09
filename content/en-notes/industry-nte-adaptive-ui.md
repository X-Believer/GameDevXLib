---
title: "How Does Neverness to Everness Make the Same Store Work Well on Both Controllers and Mobile?"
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

When building an in-game store across multiple platforms, coupling UI layout directly with transaction logic often forces teams to rewrite state flows for every new input method. In an interview, producer Kee Zhang explained the cross-platform UI of *Neverness to Everness* by dividing it into distinct layers: core business logic is shared across devices, the interface adjusts information density based on screen size, and operations follow the habits of each platform.



## One Transaction, Three Input Methods

> The interview covers the UI design principles and does not provide an implementation of the fictional transaction below. [Producers Discuss Cross-Platform UI and Menus](https://www.unrealengine.com/developer-interviews/crafting-the-urban-open-world-of-nte-neverness-to-everness-with-ue5-across-pc-playstation-5-and-mobile?lang=zh-CN)

To illustrate how this layered design works in practice, consider a fictional store transaction—note that the actual implementation code of the store is not publicly available. Whenever a player makes a purchase, determining which item is being bought, whether inventory is sufficient, and how much balance remains afterward must yield consistent results across all devices.

Meanwhile, whether players interact using mouse pointers, joystick focus, or direct screen taps belongs to a separate layer of decision-making. Isolating core transaction rules from layout density and input handling ensures that underlying account states stay reliable regardless of how the storefront adapts visually.

<span id="after-the-layout-changes-from-horizontal-to-vertical-where-should-the-focus-be-placed" aria-hidden="true"></span>

## After the Layout Changes from Horizontal to Vertical, Where Should the Focus Go?

Even with clear architectural layers, layout reflow can introduce subtle edge cases. Consider an easy-to-miss test scenario: a player selects the fourth product on a wide screen and then resizes the window, switching the grid from multiple columns to a single vertical column.

If the UI stores the active selection by grid coordinates—such as the "first cell in the second row"—reflowing the layout may shift focus onto a completely different product. Storing the product's identity instead, and then scrolling that item into view in its new position, preserves the player's actual choice across layout changes.

On mobile devices, however, a separate ergonomic issue arises: after adjusting purchase quantity or dismissing a system prompt, can the player still comfortably reach the confirm button? Shared underlying data solves the item identity problem, but it cannot choose a usable button size or placement for touch screens.



## Using the Same Purchase Record for Cross-Platform Acceptance

Teams can verify both transaction consistency and input ergonomics using a controlled acceptance test. Prepare two identically priced items in the store, and give the test account only enough currency for a single purchase. Across desktop, controller, and mobile devices, execute the exact same sequence: select the second item, open its details, return to the previous screen, and confirm the purchase.

Evaluate each run against two separate sets of criteria:
* **Transaction consistency:** Compare the final purchased item IDs and remaining balances across all three platforms to ensure they match.
* **Platform interaction cost:** Check each step for lost focus, repeated submissions, or incorrect targeting caused by specific input modes.

If only the mobile device fails during this test, start by separating backend state from UI occlusion—determine whether the business call received two confirmation triggers, or if the confirm button was covered by a pop-up lingering from the previous step.
