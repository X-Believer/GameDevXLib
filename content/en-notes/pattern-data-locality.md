---
title: "Why do a thousand mine carts need their maintenance manuals every frame?"
subtitle: "Use hot and cold fields to estimate how much data a single pass touches and identify the fields the update actually needs."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Data Locality, Cold-Warm Separation, Caching, Sequential Access"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · Hot/cold splitting", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/data-locality.markdown#L614-L671"}]
---

A mine cart updates its speed and distance every frame. Its maintenance record index is used when someone opens the maintenance screen. Scale that loop to a whole fleet and trace which fields it actually needs before estimating how many bytes it steps across.

## Find the field that is actually touched by the loop on each frame

Nystrom uses AI components to explain the separation of cold and hot data. If the state updated at each frame is mixed with the drop data that is used occasionally, the traversal range will increase. The reason for this separation is due to access frequency. Assigning fields the names "configuration" or "state" does not automatically indicate whether they are cold or hot; we need to go back to the specific loop that is being optimized.

## Count as one teaching level

This site assumes there are 1000 mining cars, with each car's mileage, speed, and other thermal states totaling 16 bytes, while cold data such as maintenance notes occupies 48 bytes. In a tightly packed model that ignores alignment overhead, the span of a mixed array is 64000 bytes; the span of only traversing the thermal array is 16000 bytes. This difference describes the span of consecutive addresses. The cache lines, prefetching, and other threads on real machines will affect the actual traffic, so it cannot be directly concluded that the program is four times faster.

## Find a disadvantageous scenario for the splitting solution

First, measure the normal movement of the fleet, and then assess the downtime for repairs, which requires reading cold data for each vehicle individually. Record the same number of vehicles, calculate the median and slower samples for construction and update times, and check whether the split indexes still point to the correct vehicles. If the movement per frame takes very little time, but the downtime phase involves a large amount of scattered access, there is reason to reconsider the split granularity or the order of storage.
