---
title: "usePlaybackControls()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/usePlaybackControls.ts:42"
displayPath: "Renderer/View/Video/Hooks/usePlaybackControls"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/usePlaybackControls/functions/usePlaybackControls.md"
symbolKind: "Function"
---
> **usePlaybackControls**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/usePlaybackControls.ts:42](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/usePlaybackControls.ts#L42)

Coordinates playback controls behavior for this View.

## Parameters

### \_\_namedParameters

[`PlaybackControlsOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackControls/InternalDeclarations/type-aliases/PlaybackControlsOptions/)

## Returns

`object`

### goToLiveEdge

> **goToLiveEdge**: () => `void`

#### Returns

`void`

### seekTo

> **seekTo**: (`seconds`, `reportError`, `followLive`) => `void`

#### Parameters

##### seconds

`number`

##### reportError?

`boolean` = `true`

##### followLive?

`boolean` = `false`

#### Returns

`void`

### togglePlayback

> **togglePlayback**: () => `void`

#### Returns

`void`
