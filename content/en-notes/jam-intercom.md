---
title: "How Does a Single Intercom Beep Become a Conversational Language?"
subtitle: What one button can express depends on whether players can tell what the system heard.
kind: Jam 作品分析
group: GMTK 2019
categories:
- jams
- design
year: '2019'
sourceAuthors:
- J.J. Morgan
keywords: one-button input, duration, communication, feedback, accessibility
status: 榜单与作者说明对读
sources:
- label: Intercom · creator’s game page
  url: https://jjmorgan.itch.io/intercom
- label: GMTK 2019 · official category results
  url: https://itch.io/jam/gmtk-2019/results
---

<span id="an-intercom-takes-away-the-directional-controls" aria-hidden="true"></span>

## Designing Expressive Space from a Single Pitch and Press Duration

When an assistant inside a laboratory cannot see the route ahead and the player can only communicate through an intercom that emits a single pitch, standard directional controls give way to duration-based signaling. Even though the tone's pitch stays fixed, the length of a press on the Space bar can still vary, creating room for distinct commands. The creator later clarified the input expectations for short and long tones, noting that a short tone requires a quick tap while a long tone need not exceed half a second—though that half-second figure serves as player-facing guidance rather than establishing the exact threshold coded inside the program. [Creator’s game page](https://jjmorgan.itch.io/intercom) This minimalist single-button vocabulary resonated during its jam run, where Intercom ranked third in Overall in 2019 with 34 ratings. [Category results](https://itch.io/jam/gmtk-2019/results)

<span id="who-misunderstood-whom" aria-hidden="true"></span>

## Separating Input Recognition from Command Feedback

Suppose a player intends to send a long tone, yet the assistant stays completely put: at least two points in the interaction could have broken down. The press might have been too brief and registered as a short tone, or the long tone might have arrived exactly as intended while the player misunderstood what that signal means in the current situation. Returning the exact same silence for both outcomes pushes players to press the key harder out of frustration. To resolve that ambiguity, separating the immediate acknowledgment of whether a short or long tone was recognized from the feedback showing the assistant's resulting action lets players tell whether they need to adjust their physical gesture or rethink their command.

<span id="test-the-vocabulary-before-the-button" aria-hidden="true"></span>

## Isolating Single-Button Friction with Paper Cards and Timed Presses

Before tuning input thresholds in code, designers can run a two-stage comparison to pinpoint where a one-button prototype stalls. Start by giving a tester two cards representing short and long tones and asking them to guide a partner through the route using only those symbols, which reveals where the vocabulary itself causes confusion. Next, repeat the exact same route and vocabulary using timed key presses instead of cards. If the card run succeeds while the button run breaks down, recognition and feedback are the first places to investigate—a comparison that isolates the physical burden of timed input while preserving the core pleasure of communicating through a single button.
