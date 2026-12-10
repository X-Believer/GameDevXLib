---
title: "How Detention Teaches Unfamiliar Players to Survive on Their Own"
subtitle: "Tiff Liu of Chitu opened the notes, offerings, and rituals. They are each responsible for explaining the situation, determining the next steps, and advancing the narrative."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2017"
categories: ["industry", "design"]
sourceAuthors: ["Tiff Liu"]
keywords: "Back-to-School Detention, Red Candle, Cultural Localization, Folklore, Education, Survival Rules, Environmental Narrative"
status: "开发成员复盘专题研读"
sources: [{"label": "Tiff Liu · Three Cases of Cultural Background, Folk Mechanisms, and Ritual Narratives", "url": "https://www.gamedeveloper.com/design/detention-postmortem-localizing-a-taiwanese-game-for-western-audiences"}]
---

Stepping into the classrooms and corridors of an imagined Taiwanese school during the martial law era, players rely on scavenged objects and scattered notes to survive immediate threats. As a point-and-click horror adventure, *Detention* puts players who know local taboos on the exact same exploration path as complete newcomers: while the former might immediately recognize how to evade a spirit, the latter must piece together an actionable survival step directly from clues found inside the school. [Red Candle Games’ press kit](https://redcandlegames.com/presskit/sheet.php?p=detention)

<span id="what-should-players-first-understand" aria-hidden="true"></span>

## Separating Urgent Actions from Worldbuilding

When an unfamiliar spirit closes in, a player's most pressing need is knowing what they can do right at that moment. During a postmortem, Tiff Liu—a member of the development team—distinguished between two separate roles that in-game notes play: certain entries deliver direct clues for survival or puzzle-solving, whereas others rely on campus furnishings and posted signs to flesh out the broader social context. [Examples of notes and notices provided by developers](https://www.gamedeveloper.com/design/detention-postmortem-localizing-a-taiwanese-game-for-western-audiences)

Cramming narrative exposition and urgent survival instructions into a single dense paragraph creates an immediate bottleneck. Players encountering danger for the first time are unlikely to absorb either layer of information under pressure. Separating actionable rules from atmospheric lore ensures that immediate survival mechanics remain readable when it counts.

<span id="how-do-cultural-details-become-part-of-the-rules-that-govern-actions" aria-hidden="true"></span>

## Narrowing a Full Ritual Down to One Feedback Loop

In practice, the game presents two distinct, parallel survival actions for players to grasp: placing offerings can distract the Wǎngliǎng, while holding one's breath helps the character slip quietly past lingering spirits. Each serves as a standalone option with its own clear feedback, giving players flexible ways to respond. Players well-versed in related legends may experience a sense of recognition from these rules, yet newcomers to this cultural imagery can still grasp the exact same operable relationship through direct feedback between the character and the environment. [Review of offerings, breathtaking moments, and rituals](https://www.gamedeveloper.com/design/detention-postmortem-localizing-a-taiwanese-game-for-western-audiences)

Reaching this clarity required cutting back early ambitions. Tiff Liu recalled an unsuccessful attempt in which the team initially tried to explain an entire folk ritual using combined text and illustrations. Playtesting quickly revealed that the explanation was far too complicated. In response, the team narrowed the scope to focus specifically on the process of burning paper money. By reducing how much information a player must process at any single moment, cultural details naturally became part of the rules governing player actions.

<span id="have-two-testers-with-different-backgrounds-walk-the-same-path" aria-hidden="true"></span>

## Validating Guidance with Two Contrasting Testers

To test this kind of environmental teaching in an early prototype, build a safe onboarding room followed immediately by a room where the player encounters a spiritual entity. Have two playtesters with contrasting backgrounds walk through the exact same sequence: one who is already familiar with the cultural subject matter, and another who has never encountered it before.

Evaluate the session across two checkpoints:

1. **Observe actionable discovery**: Watch whether both testers can identify a feasible next step on their own. If only the culturally familiar tester figures out what to do, the missing piece is an internal hint within the game environment itself.
2. **Probe causal understanding**: Once both testers execute the right action, ask why they believe that action works. If they are merely repeating a rigid mantra without context, follow up by asking where the offering was placed and who might have left it behind.

Designing a single scenario that supports both immediate execution and contextual understanding addresses the core design challenge highlighted by *Detention* far more effectively than displaying an encyclopedic explanation on a game-over screen.
