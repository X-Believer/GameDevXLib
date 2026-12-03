---
title: "Can you tell which teammate needs help when their markers lose their colour?"
subtitle: "Break down a team assistance signal into identities, events, and directions, and assign recognizable expressions to each piece of information."
kind: "教程精读"
group: "Xbox Accessibility Guidelines"
categories: ["design", "authors"]
sourceAuthors: ["Microsoft · Xbox Accessibility"]
keywords: "XAG 103 Multisensory Tips: Team Members, Orientation, Shape, Icons"
status: "官方设计指南研读"
sources: [{"label": "Microsoft Xbox Accessibility Guideline 103", "url": "https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues"}]
---

A blue dot on the small map has turned into a purple dot. The producer knows that this is a signal from a teammate asking for help, but the first person to join the team needs to remember the meaning of both colors. Even if the icon's outline is changed, a teammate who cannot see the map will still miss the entire event.

## First, write down the facts that should be conveyed in the prompt.

XAG 103 proposes solutions for two different problems. Key information can be conveyed through color, which can be enhanced with shapes, text, or patterns. To ensure that purely visual information can be perceived by other senses, it is also necessary to consider spatial sound, voice, or touch. The former improves the recognition within the screen, while the latter provides players with another way to receive messages. These two aspects of inspection are suitable for being written into separate requirements documents.

## Ensure that every expression can answer the player's questions

This archive uses a cooperative exploration prototype as an example. The help indicator is represented by an open palm, with the names of teammates displayed beside it. The sound is read as "Lin is asking for help, on the left side," and the direction is updated as the following character rotates. The shape of the palm helps with event recognition, while the names distinguish the people sending signals. The direction helps determine where to go. If only a loud warning sound is played, players will know that something has happened, but they still won't know who should be helped.

## Use two simultaneous events for acceptance

First, turn off the sound. Have a companion signal from the left and right sides, front and back. The tester then says two names and directions. Then hide the small map and repeat the process under permissible audio or tactile settings. Record the fact that the player missed something, and adjust the corresponding expression. This method can also reveal issues where the left and right sound cues provide directions, and two sounds with the same tone may confuse the teammates.
