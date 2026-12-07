---
title: "Should Players Stop for This Story Beat or Hear It on the Run?"
subtitle: Jolie Menzel translates narrative goals into level actions, pacing, and tone. A chase and a search for clues demand different delivery methods.
year: '2017'
kind: GDC 精读
group: GDC 2017
categories:
- gdc
- design
speakers:
- Jolie Menzel
keywords:
- Jolie Menzel
- Level Design Workshop
- narrative levels
- pacing
- player agency
- environmental storytelling
- Telltale
- The Walking Dead
- Die Hard
status: 全场转录精读
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=FhKjv7CPUqw
- label: GDC Vault · session and speaker
  url: https://gdcvault.com/play/1024302/
- label: Speaker’s official slides
  url: https://media.gdcvault.com/gdc2017/Presentations/Menzel_Narrative%20Approach%20Level%20Design.pdf
- label: English machine transcript of the recording
  url: https://dklassic.github.io/GDC-transcript/?v=FhKjv7CPUqw
related:
- gdc-2017
- gdc-2008-portal
---

When a player sprints after a target, the clue you carefully placed on a desk often flashes past at the edge of the screen. Adding a visual glint might draw the eye, yet the earlier design question is more fundamental: does this passage ask the player to run under pressure, or to stop and investigate?

This archive cross-checked the official GDC 2017 session record and slides against 549 English machine-transcript entries spanning from the opening at 00:02 to the method recap at 28:07, using speaker credits and slide text to resolve caption errors [GDC session](https://gdcvault.com/play/1024302/) [Official slides](https://media.gdcvault.com/gdc2017/Presentations/Menzel_Narrative%20Approach%20Level%20Design.pdf). [Public transcript](https://dklassic.github.io/GDC-transcript/?v=FhKjv7CPUqw) The workshop centers on when a level gives players the bandwidth to see, hear, and understand the story. Take a posted notice stating that a path is closed: if it serves as flavor for an old site, players can choose whether to stop and read it; if it explains why the next door will not open, the level needs to carve out a moment for them to catch it. Designers need to determine what the information changes about the player's next action before deciding whether it belongs in a hallway prop, a conversation, or a cutscene. [Menzel's official slides](https://media.gdcvault.com/gdc2017/Presentations/Menzel_Narrative%20Approach%20Level%20Design.pdf)

<span id="how-can-an-adapted-level-retain-the-feeling-of-its-source" aria-hidden="true"></span>

## Retaining the Feel of Source Material Across Revisions

Across projects at Telltale and Ubisoft, Menzel maintained a consistent anchor: even after heavy level revisions, the team could return to the source material and ask what a sequence was supposed to feel like. She treats theme, character, and environment as relatively stable reference points, then translates story events into actions the player performs, sequence order and pauses into pacing, and the mode of presentation into tone. [Around 09:00 · Story material into play](https://www.youtube.com/watch?v=FhKjv7CPUqw&t=540s) In her *Die Hard* example, simply copying the architecture and dialogue misses a vital element: the protagonist spends stretches of the story trying to find a way out and solving problems with whatever is at hand. If a level asks the player to repeat the exact same action from start to finish, architectural fidelity alone may never recover that original tension. [Around 23:00 · Revisiting the adaptation](https://www.youtube.com/watch?v=FhKjv7CPUqw&t=1380s)

<span id="separate-how-reliably-information-arrives-from-what-players-can-do" aria-hidden="true"></span>

## Separating Delivery Reliability from Player Agency

Different narrative tools carry distinct trade-offs between directing attention and preserving control:

* **Cinematics** reliably direct what the player sees, but they take control away.
* **Environmental clues** support self-directed exploration, though they carry a higher risk of being missed.
* **Audio logs** can play while the player is moving, yet they cannot guarantee the listener has spare attention to process them.
* **Dialogue choices** appear to combine active participation with reliable delivery, but they still switch the player into a separate activity. [Around 14:00 · Two axes for comparison](https://www.youtube.com/watch?v=FhKjv7CPUqw&t=840s)

A slower search for food clues in *The Walking Dead* easily makes room for a conversation. Dropping that same dialogue prompt into an accelerating sequence, however, can pull attention away from the immediate problem in front of the player. [Around 17:00 · Cost of changing activities](https://www.youtube.com/watch?v=FhKjv7CPUqw&t=1020s)

When players run straight past a clue, reviewing playtest capture helps diagnose whether the text never entered the camera's view or whether they simply had no time to read while moving. Adjusting placement or camera framing may deal with the first issue. Dealing with the second often calls for reshaping the level's physical beats—such as building in a brief moment of route-finding around a corner, which naturally leaves room for a companion to deliver one essential line.

<span id="build-two-corridors-of-equal-length" aria-hidden="true"></span>

## Testing Pacing with Two Corridors of Equal Length

To test how much framing a specific beat requires, build a greybox corridor featuring a sign that reads "next station is closed" and run two controlled variations:

1. **Corridor A**: A companion keeps walking steadily toward the exit without stopping.
2. **Corridor B**: The companion pauses and waits right by the sign.

Keep the sign's type size, placement, and lighting identical across both builds, then record whether playtesters stop and whether they can explain the detour before reaching the next door. If noticeably more players recall the message in Corridor B, compare the total time it took both groups to reach the exit. If guaranteeing delivery of a minor detail slows down the entire trip, that notice may work better as optional background flavor; if the message determines the next action, the level should give players a natural opportunity to catch it.
