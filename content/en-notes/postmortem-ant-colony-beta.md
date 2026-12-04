---
title: "Why did Empires of the Undergrowth recruit a separate group of beta testers?"
subtitle: "The community manager of Slug Disco recorded the release choices made by a small team: those who purchased the beta version had varying levels of patience with the unfinished version."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2024"
categories: ["industry", "design"]
sourceAuthors: ["Mike Connor"]
keywords: "Empires of the Undergrowth Slug Disco Pre-Alpha Test, Beta Branch, Community Test, RTS"
status: "开发成员复盘专题研读"
sources: [{"label": "Mike Connor · Quality over Quantity and Optional Betas", "url": "https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access"}]
---

In Empires of the Undergrowth, you expand a nest, send workers for food, and direct colonies into battle. Changing the resources an ant requires can affect when a colony can reinforce and whether it can protect its queen. Testers willing to start a fresh run for that change and early-access players trying to finish a campaign need different release cadences. [The developer’s Steam description](https://store.steampowered.com/app/463530/Empires_of_the_Undergrowth/)

## Who's time is spent on each delivery?

Community Manager Mike Connor noted that creating a complete package for release requires at least one developer to spend a day, and the process can take even longer if issues arise. Some players are eager to test new content, while others prefer to pay for a full experience during the beta phase. If updates are released immediately after any numerical balance changes, feedback from both groups can easily mix together, leading to fragmented development time. [Connor's review of the payout costs and player expectations](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

## The same update can address two different issues simultaneously

The team collects feedback on experimental features and balance adjustments through voluntary beta tests. Before the 2022 Fire Ant update, they organized some members who could provide detailed feedback into groups. This arrangement allows developers to first identify whether a rule has serious flaws, and then observe whether a broader audience can understand the content. Experienced testers are skilled at pointing out which combinations are too strong, but they may overlook obstacles that new players see for the first time because they already understand the rules. [Author Introduction: Voluntary Testing and Fixed Groups](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

## Write two different acceptance tests for a tower defense update

Suppose you have adjusted the resource consumption of a worker ant. For the test group, the same map and starting resources are provided, and it is asked which wave will experience a snowball effect, as well as what actions trigger it. For first-time players, only standard game instructions are given, and it is asked whether they can predict the reason before the resources run out. The first group found numerical combinations, while the second group found informational hints. Reviewing both sets of answers at the time of release would be easier than averaging all "too difficult" into a single satisfaction score, which would then guide the next steps.
