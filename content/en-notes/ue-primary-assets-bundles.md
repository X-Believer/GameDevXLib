---
title: "Why Do 3D Models Enter Memory When Opening a Character Gallery?"
subtitle: "From a request that originally required only a avatar, dissect the identification of the Primary Asset, its dependencies, asynchronous callbacks, and the timing of release."
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games", "Dan Kestranek"]
keywords: "Asset Manager Primary Asset Asset Bundles Soft Reference Asynchronous Loading Preload Asset Audit Resource Management Illustrated Catalogue"
status: "全文与源码对照"
related: ["ue-umg-event-invalidation", "tom-looman"]
sources: [{"label": "Tom Looman · Asset Manager for Data Assets & Async Loading", "url": "https://tomlooman.com/unreal-engine-asset-manager-async-loading/"}, {"label": "Epic · Asset Management（UE 5.3）", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3"}, {"label": "GASDocumentation · GameMode: Loading and Using Hero Classes", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22"}]
---

When a player opens the first screen of a character gallery, the UI only needs a handful of names and portraits. Yet a load report reveals that skeletal meshes and materials have also become resident in memory. To trace why this happens, you must inspect which data asset knows about these objects and how it references them, then follow the asynchronous chain triggered by a click. Here, a primary asset is an entry the Asset Manager can resolve via a stable identifier, while a bundle groups soft references under a shared purpose name.

<span id="finding-dependencies-along-a-headshot-request" aria-hidden="true"></span>
## Tracing Dependencies Along a Portrait Request

Imagine a character catalog with a hundred entries. The list view only requires names and portraits; a three-dimensional model is needed only after a player selects a character. If every character profile holds a hard reference to a full character blueprint, merely opening the list can cause the loader to pull in meshes, materials, and other hard dependencies attached to that blueprint. Making the entry call asynchronous lets the caller return early, but it does not shrink the dependency tree. To control how much data gets read, you need to separate "what am I looking for" from "what do I want to use it for" inside the data model.

Looman illustrates this pattern using monster configurations. Data assets describe a monster's attributes and spawnable class, and game logic requests the asset after obtaining its identifier. An `FPrimaryAssetId` consists of a type and a name—for instance, `CharacterProfile:Archivist`. The Asset Manager locates the primary asset from this identifier, whereas bundles organize soft references inside the primary asset by name so they can be loaded for a specific purpose. However, any hard dependencies on the primary asset itself still enter the loading chain. If you only have a file path, you can request it directly through the Streamable Manager, though the primary asset system adds discovery, naming, and unified management on top. [Looman](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) [Epic's definitions of main assets and bundles](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

<span id="a-visual-guide-that-allows-for-quick-switching-of-selections" aria-hidden="true"></span>
## Building a Gallery That Handles Rapid Selection Changes

The loader decides when an asset read completes, while the player's latest input dictates which character is currently selected. You can test whether the gallery respects both constraints by constructing two callbacks from two character profiles that finish out of order.

1. **Define a native primary asset**: Create `UCharacterProfile : UPrimaryDataAsset`, store the display name directly on the profile, and override `GetPrimaryAssetId()` to return an identifier typed as `CharacterProfile` with the asset name as its name. Create two data asset instances, register the matching type name, base class, and scan directory under Project Settings → Asset Manager → Primary Asset Types to Scan, and verify with Asset Audit that both records resolve by type.
2. **Isolate portrait and mesh soft references**: Convert both the portrait and the 3D mesh into independent soft references. Keep the list backed by lightweight entry indices holding only the display name and primary asset ID. Request the portrait bundle solely for visible list entries, and defer requesting the mesh bundle until entering the 3D preview so the loading boundaries remain distinct.

```cpp
// Example field in UCharacterProfile. A soft reference stores the path even while the target asset is not resident.
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Portrait"))
TSoftObjectPtr<UTexture2D> Portrait;

// Only the 3D preview needs this mesh.
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Preview"))
TSoftObjectPtr<USkeletalMesh> PreviewMesh;
```

Before firing the request, display a placeholder image and bind both the asset ID and the current selection sequence number to the callback. In the UI controller snippet below, `SelectionRevision` is a member variable incremented on every selection change.

```cpp
const uint64 Revision = ++SelectionRevision;
const TArray<FName> Bundles{ FName(TEXT("Portrait")) };
auto Ready = FStreamableDelegate::CreateUObject(
    this, &ThisClass::OnPortraitReady, ProfileId, Revision);
UAssetManager::Get().LoadPrimaryAsset(ProfileId, Bundles, Ready);
```

Inside `OnPortraitReady`, first compare the returned sequence number against the live `SelectionRevision`. If the player clicks A and then quickly clicks B, the late callback for A must exit immediately. For a valid callback, fetch the profile via `GetPrimaryAssetObject(ProfileId)` and update the widget only after confirming both the profile and `Portrait.Get()` are valid; if loading fails, keep the placeholder and log the ID. Closing the UI should also advance the sequence number so any in-flight callbacks become stale. Using a revision counter here is a specific gallery design choice, whereas Looman's example demonstrates passing custom parameters into asynchronous delegates.

> **Terminology note:** Each selection still issues a request. The revision check filters stale callback results; it neither coalesces requests nor cancels in-flight loads. This should be distinguished from request debouncing, which reduces the number of calls.

<span id="after-turning-off-the-interface-who-is-responsible-for-resources" aria-hidden="true"></span>
## Managing Resource Ownership After Closing the UI

A gallery can prefetch portraits likely to appear on the next page. Looman distinguishes between two resource lifecycles. Preload requests can express temporary demand through a held streamable handle; once the last relevant handle is released, other owners may still keep the asset alive. By contrast, a load state established through an explicit `LoadPrimaryAsset` call typically requires the managing system to explicitly unload it or change active bundles.

When switching tabs, both the gallery and a character selection screen might display the same portrait simultaneously. A shared resource management layer can track demand across screens and drop the load state only after the final consumer exits, though actual reclamation still depends on remaining references and garbage collection timing. [Looman's Preloading Assets Section](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) [Epic's Asset Manager and Streamable Manager Instructions](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

To reproduce and verify behavior cleanly, test the two requests in isolation. Clear any scene objects that might already reference the character mesh, open only the gallery list, and inspect the load boundaries with Asset Audit. Next, open a single character preview and record the newly added meshes. Relying on a single cumulative memory snapshot risks blaming the gallery for a mesh that an earlier level actor had already loaded.

<span id="set-an-acceptance-criterion-for-the-changes-in-comparison-items" aria-hidden="true"></span>
## Setting Acceptance Criteria Against Reference Projects

In GASDocumentation, `AGASDocumentationGameMode` calls `StaticLoadClass` with a fixed path inside its constructor to cache a hero class that `RespawnHero` later spawns. That setup serves a single, known class that must be ready upon respawn, whereas a character gallery manages a large pool of optional assets that benefit from isolated loading boundaries. Because their requirements differ, spotting a synchronous load in that constructor does not by itself prove a respawn hitch without timing and duration evidence. [Project Constructor](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22) [RespawnHero](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L63-L78)

Before signing off on the changes, launch a fresh process of a packaged Development build, open the gallery, measure when the first valid portrait renders, and log the exact moment the 3D mesh package first loads. Run through four distinct checks:

* Browsing only the initial gallery list;
* Opening a character's 3D preview;
* Rapidly switching between multiple characters;
* Closing the gallery window while requests are still in flight.

The initial list screen should never pull in preview meshes due to gallery requests, and the final selection must govern what appears on screen. If a mesh loads early, trace other hard references through the Reference Viewer and check runtime load logs to identify what triggered it first. Asset Audit helps surface candidate dependencies, while disk size and measured resident memory should always be recorded separately.
