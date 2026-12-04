---
title: "Why did an achievement notification briefly stall character movement?"
subtitle: "Follow a synchronous notification to see where callbacks spend time and what work can safely wait."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Observer Synchronous Broadcasting Achievements Timing Frame Consumption"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Is it too fast?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300"}]
---

A character enters an achievement trigger while the player is still holding forward. Suppose movement waits for the achievement listener to load an icon and save the unlock. A notification can then stall the frame that moved the character across the boundary. Follow the notification back to its caller and time each callback.

## Subscribers can be far away, yet the same call chain is still executed.

The chapter starts with an analysis of game events from the perspective of the achievement system, highlighting that the traditional observer pattern would synchronize the calls to subscribers. The publisher would have to wait for all callbacks to return before proceeding. When a character reaches a landmark, the achievement listener first records the achievement, then reads the icon and writes the save file. If these two steps are also executed synchronously, players will perceive a slight delay in movement when reaching the landmark. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300)

## It is necessary to determine now, and we can present later.

In this example, the conditions may only be met in this frame. When making decisions, it is important to record the landmark ID, character ID, and the moment when the conditions are met. If the decision is postponed, only the character pointer should be recorded, as the character might have moved away by the next frame. Conversely, the prompt icon and sound can usually be displayed later using the already determined results. By dividing the process into two steps, developers can maintain the semantic consistency of the rules while reducing the wait time in the main process.

## Set two time points for the call boundary

Record the time taken before and after the event is released, and then record the intervals each subscriber completes. Compare three scenarios: no interface, single achievement, and multiple prompts with consecutive completion. If the time before and after the release is slow, and the rule judgment only accounts for a short period, then it can be localized along with specific listeners. If you want the interface to be delayed, an example where a character has already left the scene should also be included, ensuring that delayed notifications no longer rely on short-lived objects.
