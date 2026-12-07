---
title: "Why Does Minit Feel Like Forward Progress When You Collapse Every Minute?"
subtitle: "Kitty Calis distinguishes the duration of a single life from the accumulation of adventures, leaving shoes, watering cans, and shortcuts for the next round."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2019"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Kitty Calis"]
keywords: "Minit: One-minute time loop, player progression, respawn, checkpoint, path design, black-and-white game."
status: "IGF 系列原创访谈专题研读 · 一分钟进展与秘密"
sources: [{"label": "Kitty Calis · Distilling progression into one-minute bites", "url": "https://www.gamedeveloper.com/business/road-to-the-igf-calis-nijman-kallio-and-johann-s-i-minit-i-", "interview": {"format": "Public Interview Text", "guest": "Kitty Calis"}}]
---

<span id="countdown-has-reached-zero-what-should-still-be-remembered" aria-hidden="true"></span>

## What Stays in the World After the Countdown Hits Zero

The loop in *Minit* begins the moment your character picks up a cursed sword. Stepping out of a house in a top-down view, you scout for open paths, obstacles you can clear, and items that help you advance, only to start over once sixty seconds run out. On the next attempt, taking a familiar fork with a new item or an unlocked shortcut lets you reach ground that was previously out of reach before time expired. Tracking how that reachable territory expands from one life to the next is the clearest way to see how the game builds a sense of progress.

Kitty Calis explains that *Minit* started as a jam prototype before the team layered on tighter constraints until the time limit, controls, and black-and-white presentation were firmly defined. Even though the character only gets one minute per run, items already collected carry over—such as the faster shoes and the watering can—and unlocking a secret teleport route continues to pay off on later attempts. The timer resets the immediate pace, yet prior choices still leave a lasting mark on the world. [Q&A on One-Minute Progress](https://www.gamedeveloper.com/business/road-to-the-igf-calis-nijman-kallio-and-johann-s-i-minit-i-)

<span id="walking-the-same-path-a-second-time-the-reasons-should-change" aria-hidden="true"></span>

## Changing the Reason to Walk the Same Path Twice

On an initial trip east, you might simply want to see where the road ends. Returning along that same stretch after picking up the shoes gets you there several seconds sooner, freeing up those extra seconds to explore beyond the old boundary. If you want to give players a compelling reason to revisit familiar territory, let a newly acquired tool prove its usefulness on a known route right away. Calis notes that the team wanted the puzzles to feel distinct, relying on repeated playtesting to see which secrets players could realistically uncover within the clock. [Explanation of puzzles, secrets, and time limits in the original interview](https://www.gamedeveloper.com/business/road-to-the-igf-calis-nijman-kallio-and-johann-s-i-minit-i-)

<span id="draw-the-reachable-area-after-respawn-on-three-wheels" aria-hidden="true"></span>

## Mapping Reachable Ground Across Three Runs

When testing your own short-loop prototype, try sketching the same small map across three stages—on first arrival, after finding an item, and after opening a shortcut—and mark the farthest point a player can reach under the same time limit. During playtests, pay close attention to the final ten seconds of each attempt: does the player spot a fresh clue right before the reset, or are they repeatedly stuck watching an action they cannot finish in time? Catching a clue at the buzzer gives the next run an immediate objective, whereas an unfinished action suggests you may need to reposition the reward or adjust the starting point.
