---
title: "Why Empires of the Undergrowth Invites Experiment-Ready Players Into a Separate Beta"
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

In Empires of the Undergrowth, the core gameplay loop revolves around expanding a nest, dispatching workers to gather food, and leading ant colonies into battle. Adjusting the resource cost of a single ant caste triggers a chain reaction that alters reinforcement timing and determines whether the queen can survive an assault. Because these core numbers reshape the entire run, testers willing to restart a campaign to probe new mechanics require a fundamentally different release cadence than early-access players who simply want to finish their current playthrough. [The developer’s Steam description](https://store.steampowered.com/app/463530/Empires_of_the_Undergrowth/)

<span id="whos-time-is-spent-on-each-delivery" aria-hidden="true"></span>

## The Hidden Cost of Frequent Builds and Mixed Feedback

For a small development team, pushing a public update carries a heavy operational price tag. Community Manager Mike Connor noted that assembling a complete, release-ready build requires at least one developer to dedicate a full day to the process—and any unexpected complications can stretch that timeline even further.

During early access, player expectations naturally diverge: while some players are eager to experiment with work-in-progress features, others pay for a cohesive, uninterrupted campaign experience. If the studio pushes a public patch after every minor numerical balance tweak, developer schedules become fragmented by constant packaging overhead, and feedback from both audiences blends together into noisy, conflicting signals. [Connor's review of the payout costs and player expectations](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

<span id="the-same-update-can-address-two-different-issues-simultaneously" aria-hidden="true"></span>

## Staged Testing: Catching Rule Flaws Before Checking Comprehension

To separate these workflows, the team relies on voluntary beta branches to gather targeted feedback on experimental features and balance adjustments. Ahead of the 2022 Fire Ant update, they took this a step further by organizing select community members capable of providing detailed reports into focused testing groups.

This tiered setup enables a single update to answer two distinct questions in sequence. First, developers work with dedicated testers to verify whether a new rule introduces severe exploits or balance flaws; afterward, they observe how a broader audience grasps the mechanics. Experienced testers excel at pinpointing overpowered unit combinations, yet their deep familiarity with the underlying systems can blind them to the friction and confusion a newcomer faces on a first playthrough. [Author Introduction: Voluntary Testing and Fixed Groups](https://www.gamedeveloper.com/design/postmortem-how-empires-of-the-undergrowth-came-together-in-over-7-years-of-early-access)

<span id="write-two-different-acceptance-tests-for-a-tower-defense-update" aria-hidden="true"></span>

## Writing Two Distinct Acceptance Tests for a Tower Defense Update

Applying this approach to a hypothetical tower defense balance pass—suppose you have just altered the resource consumption of a worker ant—means evaluating the change through two separate lenses:

- **For the dedicated test group**: Provide the exact same map and starting resources, then ask which wave triggers a snowball effect and what specific actions set it off. This isolates pure numerical and mechanical interactions.
- **For first-time players**: Supply only the standard in-game instructions, then ask whether they can predict why their economy is failing before their resources actually hit zero. This evaluates the clarity of in-game signaling and informational cues.

Reviewing these two sets of answers independently at release gives developers actionable direction on whether to adjust unit stats or rewrite UI prompts—far more useful than averaging every "too difficult" complaint into a single satisfaction score.
