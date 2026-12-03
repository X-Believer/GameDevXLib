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

Imagine an online hall sending player-made preview images, and the next moment, the room owner clicks "Ready". If both processes share a strictly ordered message flow, even minor state changes might be delayed behind larger messages. Valve's public API allows connected devices to use multiple channels: each channel has a unique number, and messages are sent in the order they are queued. Messages across channels may be sent in a different order. Therefore, the hall's state and the images can be independent of each other, but the business logic must also allow them to arrive in both orders. [Fixed API comments in the submission](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## Priority determines who gets service first, while weight determines how to share resources among peers.

The lower the priority value of `ConfigureConnectionLanes`, the more prominent it is in the queue. When higher-priority channels have messages to send, lower-priority channels must wait. Channels with the same priority and available data will share bandwidth based on their weights; idle channels do not retain bandwidth for future emergencies. For example, if both chat and map thumbnail updates need continuous bandwidth, it is necessary to decide whether to place them in the same priority level, rather than simply increasing the weight of lower-priority channels. [Scheduling Rules and Examples in Source Code](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## Record the waiting time, as well as the consequences of disorder.

In the prototype for local use, display both a large image and a small hall status simultaneously. Separate the two from the same channel to different channels. Compare the display delay of the "ready" status with the final completion time of the image. Also simulate the situation where the status arrives first and the image arrives later, to check if the UI will mistakenly paste the old image onto the next map. Carrying the map version for both the status and the image is an application-level approach in this example. The division of channels in the protocol solves the issue of sending scheduling, while version association is the responsibility of the business that uses it. [Steamworks Interface Manual](https://partner.steamgames.com/doc/api/ISteamNetworkingSockets#ConfigureConnectionLanes)
