---
title: "Katamari's Ball Can Keep Growing, So Why Can't It Break All the Way Back Down?"
subtitle: "Kogaki Keita recorded a gameplay that was abandoned during production. The diameter of the ball can be reduced, but the small objects absorbed may not be able to be retrieved individually."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2004"
categories: ["industry", "design"]
sourceAuthors: ["Keita Takahashi"]
keywords: "Katamari Damacy by Keita Takahashi Object Lifecycle Scale Variation State Reversibility Level Design"
status: "开发成员复盘专题研读"
sources: [{"label": "Takahashi Keita · Originally published in December 2004, reissued in 2024. See Falling apart", "url": "https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-"}]
---

Picture two balls, both three metres across, hitting the same wall—one having picked up a trash can, the other a signboard. Knowing only the ball's diameter tells you very little about which object should actually fall off on impact. In the *Katamari Damacy* postmortem, Keita Takahashi recalled a more ambitious idea where collisions could keep breaking the ball apart until it was small again, though the shipped game ultimately kept only a limited amount of shedding. [The original postmortem of "Falling apart"](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

<span id="two-balls-of-the-same-diameter-each-possibly-containing-a-different-world" aria-hidden="true"></span>

## Same Diameter, Different Worlds Inside

Growing a ball only requires accumulating volume and expanding a collision radius, whereas breaking it apart demands reversing a history that the radius alone cannot capture. Diameter is a compressed metric that flattens out the distinct shapes, sizes, and attachment points of everything stuck inside. Because two balls of identical size can hold completely different sets of items, shrinking cannot be handled by subtracting numbers—the game has to decide which concrete object gets ejected.

<span id="the-moment-of-reducing-burdens-also-determines-how-far-one-can-go-back" aria-hidden="true"></span>

## When You Drop the Data, You Cap How Far Back You Can Go

As the ball grows larger, the small objects enclosed deep inside become completely hidden from view. According to the author, the team would absorb these invisible inner objects and clear their corresponding records to reduce the processing burden. Once those records are gone, adding a button to simply "reduce diameter" is not the hard part; the real challenge lies in determining which old objects should reappear and where they should be placed once exposed. That limitation sits squarely on the boundary between gameplay rules and state preservation. [Author's explanation of object absorption](https://www.gamedeveloper.com/design/postmortem-the-singular-design-of-namco-s-katamari-damacy-2004-)

<span id="decide-how-long-your-ball-needs-to-stay-on-the-table-using-six-pieces-of-paper" aria-hidden="true"></span>

## Use Six Pieces of Paper to Decide How Long Your Ball Needs to Remember

Before writing any state-management code, you can test the memory cost on a tabletop using six cards, each labeled with a different object. Every time two items get rolled up, turn that pair of cards face down on the table and keep track of only the group's total weight, then test two competing rules against the stack:

* **Surface shedding:** Because the simplified collision rule in this exercise drops only the single most recently rolled-up item upon impact, this paper rule only needs to retain the latest entry in the log.
* **Deep restoration:** Collisions can restore the ball back to its exact state three minutes earlier, which forces you to trace earlier combinations and pickup sequences.

Testing these rules on paper first helps you decide whether the program should save full object history, retain only a superficial outer layer, or adjust the collision rules instead. Two designs that look very similar to the player can place vastly different demands on runtime memory and storage.
