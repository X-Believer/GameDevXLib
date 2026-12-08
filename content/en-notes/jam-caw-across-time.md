---
title: "Why the Puzzle Isn’t Solved When Your Future Self Sends the Key"
subtitle: Borrowing across time opens a door now and leaves a promise to fulfill later.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Antidissmist
- Leko
- natanco
- TheGreenDS
- Haasio
keywords: time loop, causality, clock tower, inventory, puzzle
status: 评委入选记录与作者说明对读
sources:
- label: Caw Across Time · creator’s game page
  url: https://antidissmist.itch.io/caw-across-time
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

Inside an ancient clocktower, a platforming puzzle unfolds around a jumping crow that uses a telephone to contact another version of itself across time. Moving forward means figuring out what the crow is missing right now, then tracking down the exact moment when that object needs to be sent. Each locked door and key inside the tower links one timeline to the next, turning current actions into the setup conditions for the version of the crow that takes over later.

<span id="receive-the-gift-before-arranging-its-delivery" aria-hidden="true"></span>

## Receiving the Item Completes Only Half the Loop

Following the creators’ description of *Caw Across Time*, the crow can ring its future self to request an item, while the game lets players switch between different temporal versions of the crow, set a key down, or hang up the phone—all under the requirement that the time loop must eventually close. [Creator’s game page](https://antidissmist.itch.io/caw-across-time)

That rule upends the standard puzzle rhythm of finding an item first and spending it second. When a key arrives through a call, the player has only collected the payoff of a future action in advance, completing half of the transaction. Unlocking the immediate barrier leaves the loop open; the player still has to guide the crow in the later timeline to physically reach that key and fulfill the delivery so the sequence holds together.

<span id="why-keep-more-than-an-inventory" aria-hidden="true"></span>

## Why a Simple Inventory Count Falls Short

Consider a simplified paper scenario to separate physical possession from a pending obligation: in the morning, the crow borrows a key over the phone to open a door; at noon, it finds the physical key behind that door; in the evening, it needs to send the key back to the morning.

If the interface tells the noon crow nothing more than “1 key in inventory,” the player can easily spend that key on a second, unrelated door, forgetting that it is already spoken for. In a prototype for this kind of puzzle, tracking who currently holds the item separately from which delivery request remains outstanding keeps those two states distinct. In this paper example, each record answers a different question—one tracks physical possession, while the other flags a commitment that has not yet been settled.

<span id="ask-the-player-when-the-loop-closes" aria-hidden="true"></span>

## Testing Whether Players Grasp the Causal Loop

Clearing a level does not automatically show that a player understands why the solution works. Playtesters can be handed three cards labeled morning, noon, and evening and asked to draw the route the key takes between them. Someone who reaches the exit yet cannot point out where the borrowed key gets repaid may have simply stumbled onto a working sequence.

Adding an optional side path that calls for the very same key offers a sharper check. When the player reaches noon again, do they voluntarily hold onto the key for the evening handoff instead of spending it on the extra door? That deliberate restraint reveals far more about their grasp of the temporal rules than opening the first door ever could. Selected as one of several titles for Mark’s Favourites in 2025, *Caw Across Time* builds its puzzles around keeping both sides of that causal ledger balanced. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
