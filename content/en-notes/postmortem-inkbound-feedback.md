---
title: "How do Inkbound’s developers reconstruct a turn that a player says felt wrong?"
subtitle: "Shiny Shoe incorporates feedback entries into the game, along with screenshots, logs, and save files, all included in the same report. The key is to determine which context can explain this issue."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry", "design"]
sourceAuthors: ["Mark Cooke"]
keywords: "Inkbound Shiny Shoe: Early Access, Single/Cooperative, In-Game Feedback, Save Files, and Reproducible Issues"
status: "开发成员复盘专题研读"
sources: [{"label": "Mark Cooke · Two Sessions on \"Feedback Made Easy\" and \"Solo vs Co-op\"", "url": "https://www.gamedeveloper.com/production/postmortem-inkbound-s-journey-in-early-access"}]
---

Inkbound is a turn-based tactics game that can be played alone or cooperatively. Players build up their abilities during a run, then make decisions about positioning and enemy threats each turn. Two players can report an unavailable button while playing with entirely different parties, abilities, and combat states. Capturing that context is one reason to put the feedback form inside the game. [Shiny Shoe’s Steam description](https://store.steampowered.com/app/1062810/Inkbound)

## What can screenshots show to players, and what can save files reveal?

Mark Cooke notes that the PC version of Inkbound allows players to submit feedback directly within the game. Players can write down their issues, and the system will incorporate screenshots, logs, save files, and some game states into the report. For example, if someone says "the turn button is broken," a screenshot could show that the button is grayed out, the save file might indicate that some actions are still pending, and the log would help identify the specific operations that just occurred. Each of these three elements supports different troubleshooting steps, allowing players to focus on the most relevant technical details without having to leave the game to determine which one is most important. [Feedback entry design for the production team](https://www.gamedeveloper.com/production/postmortem-inkbound-s-journey-in-early-access)

## The same statement can have different meanings when presented in different contexts.

The team has recorded that about 60% of matches are played solo, while 40% are cooperative. This statistic refers to the number of matches, and it cannot be used to conclude that 60% of players never play online. Solo players may be more concerned with whether they can complete the game independently, while cooperative players may care more about the amount of coordination they need from their partners. Both perspectives can come from those who have played the game seriously. If the system retains information about the mode and team status, designers can determine whether the players are discussing the same experience. [The author discusses the trade-offs between solo and collaborative approaches.](https://www.gamedeveloper.com/production/postmortem-inkbound-s-journey-in-early-access)

## Write a clear feedback form for your prototype.

In the beta version, set up a voluntary submission portal to display environmental information that will be sent with the report. Let test players first write down "what I want to do" and "what I actually saw". Collect a screenshot of the game, levels, and version number; if key states are still missing, consider adding a detailed record of events. Provide a report to students who did not participate in the test, to see if they can make a first verifiable guess. If they can only say "the button doesn't work," then identify what is missing—whether it's on-site interface details, action sequence, or the player's intended goal at that time.
