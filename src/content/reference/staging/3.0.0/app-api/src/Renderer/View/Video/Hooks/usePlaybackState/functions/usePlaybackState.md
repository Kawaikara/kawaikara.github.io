---
title: "usePlaybackState()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/usePlaybackState.ts:26"
displayPath: "Renderer/View/Video/Hooks/usePlaybackState"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/usePlaybackState/functions/usePlaybackState.md"
symbolKind: "Function"
---
> **usePlaybackState**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/usePlaybackState.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/usePlaybackState.ts#L26)

Coordinates playback state behavior for this View.

## Parameters

### \_\_namedParameters

[`PlaybackStateOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackState/InternalDeclarations/type-aliases/PlaybackStateOptions/)

## Returns

`object`

### clearFailedSource

> **clearFailedSource**: (`failedSource`) => `void`

#### Parameters

##### failedSource

[`PlayerSource`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlayerSource/)

#### Returns

`void`

### clearMpvStateUiTimer

> **clearMpvStateUiTimer**: () => `void`

#### Returns

`void`

### updatePlaybackStatus

> **updatePlaybackStatus**: (`status`) => `void`

#### Parameters

##### status

`string`

#### Returns

`void`

### updatePlayerState

> **updatePlayerState**: (`update`) => `void`

#### Parameters

##### update

`SetStateAction`\<`MpvVideoState`\>

#### Returns

`void`
