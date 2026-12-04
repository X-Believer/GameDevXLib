---
title: Can a bystander make sense of your game in three seconds?
subtitle: An easily missed color change in Typeshift and an empty-hand button in Sage Solitaire reveal how interfaces guide successive readings.
year: '2018'
kind: GDC 精读
group: GDC 2018
categories:
- gdc
- design
speakers:
- Zach Gage
keywords:
- Zach Gage
- Three Reads
- Subway Legibility
- Typeshift
- Sage Solitaire
- visual hierarchy
- interaction animation
- information design
status: 全场转录精读
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=YISKcRDcDJg
- label: GDC Vault · session and speaker
  url: https://gdcvault.com/play/1024925/Building-Games-That-Can-Be
- label: Speaker’s writing and talk index
  url: https://www.stfj.net/text/
- label: English machine transcript of the recording
  url: https://dklassic.github.io/GDC-transcript/?v=YISKcRDcDJg
related:
- gdc-2018
- gdc-2019-spire
---

On a subway, you glance at a stranger’s phone and start mentally playing the next move before ever seeing a tutorial. Zach Gage uses that experience as a goal. Let someone recognize possible actions from a glance, then reveal which rules affect their decision as they look more closely.

**Reading material.** This study follows 632 English machine-transcript entries for the official GDC 2018 video, from 00:06 through the moderator’s close at 25:27. The Q&A covers trailers, store icons, and screenshots. The visual test below is the archive’s exercise. [Session record](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be) · [Full transcript](https://dklassic.github.io/GDC-transcript/?v=YISKcRDcDJg)

Zach Gage moves from what a spectator can recognize at a glance to the feedback a player sees after acting. In Typeshift you slide columns of letters to form valid words across a row. Solving one word leaves a separate question about which letters have yet to be used. The shift from what you just completed to what remains explains why the interface needs to answer different questions in sequence. [GDC session and examples](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be)

## Walk toward a poster from across the street

Gage asks the audience to imagine a concert poster. At a distance you want to recognize the performer. Closer, you want the date and venue. If you plan to go, the ticket price matters. Three reads in a game similarly follow successive questions. In an *Into the Breach* screenshot, the board and large units establish a situation. Turn and objective information now have a context. Local numbers help choose a move. A novice need not absorb every layer at a glance. A HUD can make every field large and still leave the eye with no reason to start anywhere. [From 04:00 · Concert poster and tactics screenshot](https://www.youtube.com/watch?v=YISKcRDcDJg&t=240s)

## Why could a Typeshift color change look like a celebration?

The goal is to use each letter at least once. Some players thought they needed to find every word. Tiles change color when a word is made, but attention is already on that completed word, making color easy to dismiss as decoration. Gage presents a change planned at the time: delay the transition slightly and animate it briefly across successive tiles so the persistent update gets its own moment of attention. He presents it as a proposed remedy and gives no post-release test result. [From 13:00 · Misreading Typeshift](https://www.youtube.com/watch?v=YISKcRDcDJg&t=780s)

*Sage Solitaire* takes another approach. When no hand is selected, the area that normally shows the hand still offers access to a hand reference. The reading order tells newcomers that the solitaire game cares about the poker hand they form. Tucking help behind a corner icon could preserve the same explanation while making it far harder for a bystander to discover. [From 16:00 · Empty-hand state and help](https://www.youtube.com/watch?v=YISKcRDcDJg&t=960s)

Three seconds standardizes a screenshot test. The color update needs an active observer, so ask what changed after they complete a word. A discrepancy between those tests points to different things to adjust. Visual prominence helps the first glance, while the order in which feedback arrives helps readers recognize progress.

## Test each layer with one question

Prepare two screenshots of the same game state and a short clip of a change. Show the first for three seconds and ask what the player can probably do. Allow unlimited time on the second and ask which rule shapes this move. Then play the clip and ask which persistent state just changed. If people answer the first but miss the third, try changing feedback timing before adding tutorial text. If they cannot find the board or units in three seconds, fix the layout before polishing the animation.
