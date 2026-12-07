---
title: "Can a Bystander Read Your Game in Three Seconds?"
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

On a morning subway ride, you glance over at a stranger's phone screen. Before ever seeing a tutorial, your mind starts playing the next move for them. Game designer Zach Gage treats that exact bystander experience as a concrete design goal: let someone recognize what actions are available at a single glance, then reveal which rules shape their decision as they look more closely.

This approach comes from his GDC 2018 talk. This study follows 632 English machine-transcript entries for the official GDC 2018 video, running from the opening at 00:06 through the moderator's close at 25:27, including a Q&A session covering trailers, store icons, and screenshots. The diagnostic visual test at the end is an exercise designed by this archive [Session record](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be). [Full transcript](https://dklassic.github.io/GDC-transcript/?v=YISKcRDcDJg)

Throughout the talk, Gage moves from what a spectator can recognize at a glance to the feedback an active player sees after acting. In his word game *Typeshift*, you slide columns of letters up and down to form valid words across a center row. Solving a single word, however, leaves a separate question on the board: which letters have yet to be used? That mental shift—from what you just completed to what still remains—explains why an interface needs to answer different questions in sequence. [GDC session and examples](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be)

<span id="walk-toward-a-poster-from-across-the-street" aria-hidden="true"></span>

## Walking Toward a Poster From Across the Street

To break down how players read a screen, Gage asks the audience to imagine a concert poster across the street. At a distance, the poster only needs to let you recognize the performer. As you walk closer, you start looking for the date and venue. Only when you actually plan to go does the ticket price matter.

Three reads in a game similarly follow successive questions. Looking at an *Into the Breach* screenshot, the grid board and large mech or insect units establish the spatial situation first. Once that context is in place, the turn counter and mission objective information have something concrete to attach to. Finally, local numbers on the tiles help you choose a specific move. A novice does not need to absorb every layer in that initial glance. Conversely, a HUD that makes every data field large and prominent can still leave the eye stuck, giving the viewer no reason to start anywhere. [From 04:00 · Concert poster and tactics screenshot](https://www.youtube.com/watch?v=YISKcRDcDJg&t=240s)



## Why Could a Typeshift Color Change Look Like a Celebration?

When an interface delivers feedback at the wrong moment, players can misread a core rule even when it is visible right in front of them. The actual goal in *Typeshift* is to use every letter on the board at least once, yet some players assumed they needed to find every possible word.

The confusion came down to timing. Tiles change color the instant a word is made, right while the player's attention is still locked onto that completed word. Because the eye is focused on the solve itself, it is easy to dismiss the color shift as celebratory decoration rather than a persistent progress tracker. During the talk, Gage presented a change planned at the time: delay the color transition slightly and animate it briefly across successive tiles so the persistent update gets its own dedicated moment of attention. He presented this strictly as a proposed remedy and gave no post-release test results. [From 13:00 · Misreading Typeshift](https://www.youtube.com/watch?v=YISKcRDcDJg&t=780s)

*Sage Solitaire* takes another structural approach to reading order. When no poker hand is currently selected, the exact area that normally displays the active hand name still offers direct access to a hand reference chart. Following the natural reading order of the screen, newcomers immediately pick up a vital clue: this solitaire game cares about the poker hands they form. Tucking that help guide behind a small corner icon could preserve the exact same written explanation while making it far harder for a bystander to discover. [From 16:00 · Empty-hand state and help](https://www.youtube.com/watch?v=YISKcRDcDJg&t=960s)

<span id="test-each-layer-with-one-question" aria-hidden="true"></span>

## Testing Each Layer With One Question

Turning these principles into a practical interface check requires separating passive observation from active play. Limiting a screenshot viewer to three seconds standardizes the test around that initial glance. Evaluating a state update like *Typeshift*'s color shift, however, requires an active observer—you have to ask what changed right after they complete a word.

A discrepancy between those two tests points to different adjustments. Visual prominence helps the first glance, whereas the order and timing in which feedback arrives help players recognize progress. Simply making buttons larger will not necessarily help a player notice remaining letter tasks after solving a word.

To isolate where a screen breaks down, run a three-step test on your build:

1. **Prepare the assets**: Take two identical screenshots of the same game state, and record one short video clip showing a player action and the resulting state change.
2. **Round 1 (Three seconds, test the first glance)**: Show the first screenshot for exactly three seconds, hide it, and ask: "What can the player probably do right now?"
3. **Round 2 (Unlimited time, test rule context)**: Show the second screenshot with no time limit and ask: "Which rule shapes this specific move?"
4. **Round 3 (Video clip, test state feedback)**: Play the short clip and ask: "Which persistent state just changed?"

If participants answer the first question accurately but consistently miss the third, try adjusting the timing of your feedback before adding more tutorial text. On the other hand, if they cannot even locate the board or player units within three seconds, fixing the core layout hierarchy is far more worthwhile than polishing that state animation.
