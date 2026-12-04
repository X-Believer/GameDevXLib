---
title: "Respawning a character and reinitializing the Ability System Component"
subtitle: "A replacement pawn inherits an ASC that still holds abilities, attributes and cooldowns. How would you make respawn behave consistently?"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 respawn PlayerState OwnerActor AvatarActor InitAbilityActorInfo PossessedBy OnRep_PlayerState"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Hero character", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp"}, {"label": "Base character", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp"}, {"label": "Sample guide to ASC initialization", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-setup"}, {"label": "Epic's guide to the ASC and Actors", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

Start with what survives the death. The hero’s ASC lives on the `PlayerState`, so replacing the pawn leaves the component alive. Call `InitAbilityActorInfo` with the same owner and the new avatar, then refresh references to input, animation and the current body. Whether the hero keeps a cooldown, an active effect or an ability is a separate respawn rule.

The server sets up the replacement pawn in `PossessedBy`. Clients, including simulated proxies receiving the new player state, refresh actor info in `OnRep_PlayerState`. These events arrive at different times. Initialization only in `BeginPlay` can leave the ASC referring to the wrong avatar or leave a client waiting for an owner it did not yet have.

## Reading the code

Log `OwnerActor` and `AvatarActor` on server and client after a death and replacement. The owner should still be the `PlayerState`, and the avatar should point at the new hero. Then check when the three resources refill. The first excerpt shows server possession and the second shows the startup-ability guard. Keeping those checks separate makes it easier to spot which rule also runs on a living hero that is merely possessed again.

```cpp
// Server possession binds the ASC to its owner and new avatar.
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
InitializeAttributes();
AbilitySystemComponent->SetTagMapCount(DeadTag, 0); // Reset the sample's death-tag count.
SetHealth(GetMaxHealth());                          // The sample refills health on respawn.
AddStartupEffects();
AddCharacterAbilities();

// The base character grants startup abilities once, on the server.
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() ||
    AbilitySystemComponent->bCharacterAbilitiesGiven)
{
    return;
}
```

The client callback also initializes attributes, clears the death-tag count, refills health, mana and stamina, and attempts to bind input. The bind requires a valid input component and a binding that has not already been installed. Clearing `DeadTag` to zero assumes that removing every contribution to that tag is appropriate at respawn. [Client PlayerState callback](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268-L322)

On death, the server removes startup abilities whose source object is the outgoing pawn and whose ability class is on its startup list. It clears `bCharacterAbilitiesGiven` so the replacement can receive them. Startup effects have a separate ASC flag, `bStartupEffectsApplied`, which this death path leaves set. A guard for one operation tells you nothing about the other. [Removing granted abilities](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47-L70) · [Startup effects](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L315-L335)

## Follow-up

The source treats possession as spawn or respawn. If a disconnected player regains possession of a living character, which parts of that reset should still happen?

## Source code and references

[Hero character](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp) · [Base character](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp) · [Sample guide to ASC initialization](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-setup) · [Epic's guide to the ASC and Actors](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3)
