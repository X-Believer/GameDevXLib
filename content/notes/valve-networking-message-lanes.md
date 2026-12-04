---
title: "联机大厅正下载一张大图，怎样给“已准备”消息留出通道？"
subtitle: "读 Valve 开源网络库的公开接口，分清通道内顺序、通道间优先级和同优先级带宽权重。"
kind: "源码走读"
group: "Valve · GameNetworkingSockets"
year: "2026"
categories: ["source","engine","industry"]
sourceAuthors: ["Valve Corporation"]
keywords: "GameNetworkingSockets Valve Steam 联机 大厅 消息通道 优先级 权重 队头阻塞 可靠消息"
status: "固定提交的局部源码走读 · ISteamNetworkingSockets 接口契约"
sources: [{"label":"Valve · 固定提交中 ConfigureConnectionLanes 的说明与数值示例","url":"https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432"},{"label":"Steamworks · ISteamNetworkingSockets 接口手册","url":"https://partner.steamgames.com/doc/api/ISteamNetworkingSockets#ConfigureConnectionLanes"}]
---

## 同一条连接，可以把不同性质的消息分开排队

大厅在给玩家发送一张自制地图的预览图。这时房主点击「已准备」。如果两者按同一条严格有序的队列发送，这个很小的状态更新也可能排在图片之后。Valve 允许在一条连接上使用多条有编号的发送通道。把状态和图片送进不同通道后，仍要保持各自通道内的顺序，同时让接收端能处理两种到达次序。 [固定提交中的接口注释](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## 优先级决定先服务谁，权重决定同级如何分享

`ConfigureConnectionLanes` 的优先级数值越小，通道越先得到发送机会。只要高优先级通道还有数据，低优先级就得等。同一优先级里，多条通道都有数据时才按权重近似分配带宽，闲置的通道不会把份额存起来。若聊天与地图缩略图都需要持续传输，可以先比较放在同一级时各自拿到的带宽。 [源码中的调度规则与示例](https://github.com/ValveSoftware/GameNetworkingSockets/blob/fb56c96a24aaf389cd712fbdcae6a3b7e5279987/include/steam/isteamnetworkingsockets.h#L398-L432)

## 记录等待时间，也记录乱序的后果

可以做一个本地两端原型，让待发队列同时收到一张大图和一条 Ready 消息。先放同通道，再分开，比较 Ready 显示时间和图片完成时间。最后让状态先到、图片后到，查界面有没有把旧图贴到下一张地图上。给两条消息带上地图版本，接收端就能核对它们是否属于同一张。 [Steamworks 接口手册](https://partner.steamgames.com/doc/api/ISteamNetworkingSockets#ConfigureConnectionLanes)
