---
title: "Why does opening a character codex also load the 3D model into memory?"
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

Imagine opening the first page of a character guide. The UI needs a handful of names and portraits. A load report says skeletal meshes and materials are resident too. Identify which data knows those objects and how it references them. Here a primary asset is something the Asset Manager can find by a stable identifier. A bundle groups references by intended use. Those pieces give the two UI actions different ways to ask for data.

## Finding dependencies along a headshot request

Assuming the character catalog has a hundred entries, the list requires a name and avatar. Only when a character is selected does a three-dimensional model need to be loaded. If each character profile strictly references a character blueprint, the loader might continue loading grids, materials, and other hard dependencies based on the blueprint. By making the access asynchronous, the caller can return results first, but this does not reduce the complexity of the dependency tree. To decide how much data to read this time, it is necessary to write "what am I looking for" and "what do I want to use it for" into the data model separately.

Looman uses monster configurations as examples. Data assets describe the attributes of certain monsters and the classes they can be generated. The game logic obtains the identifiers and then applies them. The identifier `FPrimaryAssetId` consists of a type and a name. For example, we can define `CharacterProfile:Archivist`. The Asset Manager finds the main asset based on the identifier. Bundles organize soft references within the main assets by name, allowing them to be loaded according to their purpose. The hard dependencies of the main asset itself will also be included in the loading chain. If only one path is known, it can also be requested through the Streamable Manager. The main asset mechanism additionally addresses issues related to discovery, naming, and unified management. [Looman](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) · [Epic's definitions of main assets and bundles](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

## A visual guide that allows for quick switching of selections

The asset reading is determined by the loader at what time it should be completed, and who is currently selected is determined by the player's last input. Two different sequences of callbacks can be constructed using data from two characters to check whether the gallery meets both constraints.

1. Create a native `UCharacterProfile : UPrimaryDataAsset`, with the display name directly stored in the configuration. Override the `GetPrimaryAssetId()` method to return an identifier with the type `CharacterProfile` and the asset name as the name. Create two data asset instances, and configure the same name types, base classes, and directories in the project settings under **Asset Manager → Primary Asset Types to Scan**. Use Asset Audit to confirm that both records can be retrieved by type.
2. Change the avatar and model to independent soft references. Store the list using lightweight entry indexes, which include the name and main asset identifier. Request the avatar only for the currently visible entries, and request the model after entering the preview. This allows for separate checking of the list and preview loading boundaries.

```cpp
// Example field in UCharacterProfile. A soft reference stores the path even while the target asset is not resident.
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Portrait"))
TSoftObjectPtr<UTexture2D> Portrait;

// Only the 3D preview needs this mesh.
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Preview"))
TSoftObjectPtr<USkeletalMesh> PreviewMesh;
```

3. Display a placeholder image before submitting a request, and bind the asset ID and the selected sequence number to the callback. Below is the call fragment of the interface controller, where `SelectionRevision` is a member variable that is incremented by this controller.

```cpp
const uint64 Revision = ++SelectionRevision;
const TArray<FName> Bundles{ FName(TEXT("Portrait")) };
auto Ready = FStreamableDelegate::CreateUObject(
    this, &ThisClass::OnPortraitReady, ProfileId, Revision);
UAssetManager::Get().LoadPrimaryAsset(ProfileId, Bundles, Ready);
```

4. In `OnPortraitReady`, first compare the returned sequence number with the current sequence number. When clicking on A followed by B, the delayed A should return directly. Use the valid callback `GetPrimaryAssetObject(ProfileId)` to retrieve the configuration. After checking that both the configuration and `Portrait.Get()` are valid, update the screen. If the data cannot be read, retain the placeholder image and record the ID. Closing the interface also advances the sequence number, invalidating any incomplete callbacks. The sequence number chosen here is a design scheme for a gallery; Looman's example demonstrates carrying one's own parameters for asynchronous callbacks.

## After turning off the interface, who is responsible for resources?

It can pre-fetch avatars with high probability of appearing on the next page. Looman distinguishes between two types of lifecycle. Preloading requests can be expressed by the held streamable handle to meet temporary needs. After discarding the last relevant handle, other owners may still retain the resources. The loading state established by explicit `LoadPrimaryAsset` is usually explicitly unloaded or adjusted by the manager. When switching tabs, the gallery and character selection interfaces may use the same avatar simultaneously. The shared resource management system can count the usage needs of each interface and abandon the loading state only when the last user exits. The actual recycling also depends on other references and the timing of garbage collection. [Looman's Preloading Assets Section](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) · [Epic's Asset Manager and Streamable Manager Instructions](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

Test the requests separately. Remove other scene references that could already hold a model, open only the list and inspect what loaded. Then open one character preview and compare which meshes were added. A single cumulative memory reading could attribute a mesh to the guide when a previous scene caused it to load.

## Set an acceptance criterion for the changes in comparison items

GASDocumentation `AGASDocumentationGameMode` Using a fixed path in the constructor `StaticLoadClass` Obtain hero classes. `RespawnHero` Generate the character later. This code serves a known class that must be respawned. The inventory faces a large number of optional resources, making it suitable for designing separate loading boundaries. The two requirements are different; simply relying on synchronous loading in the constructor cannot determine whether respawn will cause lag, as there is a lack of evidence regarding the exact moment and duration of the issue. [Project Constructor](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22) · [RespawnHero](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L63-L78)

In the packaged Development build, open the gallery from the new process, record the time when the first valid avatar appears, and check the moment when the 3D mesh package is loaded for the first time. Test each option: viewing the list, entering the preview, making quick switches, and closing the window during loading. It is expected that the first screen will not load the preview mesh due to gallery requests; the final selection will determine the displayed result. If the mesh appears prematurely, investigate other hard references along the Reference Viewer, and use runtime loading records to determine who triggered it first. Asset Audit can help identify potential dependencies, and both the disk size and actual resident memory should be recorded separately.
