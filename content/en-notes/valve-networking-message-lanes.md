---
title: "How can a lobby deliver a Ready message while downloading a large image?"
subtitle: "Read the public interfaces of Valve's open-source network library, and understand the order within channels, the priority between channels, and the bandwidth weight for channels with the same priority."
kind: "源码走读"
group: "Valve · GameNetworkingSockets"
year: "2026"
categories: ["source", "engine", "industry"]
sourceAuthors: ["Valve Corporation"]
keywords: "GameNetworkingSockets Valve Steam multiplayer lobby messaging channels priority weight head blocking reliable messages"
status: "固定提交的局部源码走读 · ISteamNetworkingSockets 接口契约"
sources: [{"label": "Valve · Instructions and Numerical Examples for Configuring ConfigureConnectionLanes in Fixed Submissions", "url": "https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432"}, {"label": "Steamworks · ISteamNetworkingSockets Interface Manual", "url": "https://partner.steamgames.com/doc/api/ISteamNetworkingSockets#ConfigureConnectionLanes"}]
---

## The same connection can separate messages of different natures in a queue

A multiplayer lobby is sending a preview of a player-made map when the host clicks Ready. If both messages enter a single strictly ordered queue, the small status update may sit behind the image. Valve’s API gives one connection several numbered send lanes. Each lane keeps its own order. Once status and imagery use separate lanes, the application needs to handle either arrival order. [Fixed API comments in the submission](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## Priority determines who gets service first, while weight determines how to share resources among peers.

In `ConfigureConnectionLanes`, a lower number means higher priority. A lower-priority lane waits while a higher-priority one has data queued. Weights divide bandwidth approximately among active lanes of equal priority. An idle lane does not bank its share. If chat and map thumbnails both need to make steady progress, compare how much bandwidth each receives at the same priority. [Scheduling Rules and Examples in Source Code](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## Record the waiting time, as well as the consequences of disorder.

In a local two-endpoint prototype, queue a large image and a small Ready message together. Try one lane, then split them, measuring when Ready appears and when the image finishes. Finally, let the status arrive first and the image later. Check whether the UI accidentally puts the old thumbnail on the next map. A map version on both messages lets the receiver verify that they belong together. [Steamworks Interface Manual](https://partner.steamgames.com/doc/api/ISteamNetworkingSockets#ConfigureConnectionLanes)
