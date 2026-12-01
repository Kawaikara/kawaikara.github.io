---
title: "useVideoVolume()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoVolume.ts:23"
displayPath: "Renderer/View/Video/Hooks/useVideoVolume"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoVolume/functions/useVideoVolume.md"
symbolKind: "Function"
---
> **useVideoVolume**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoVolume.ts:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoVolume.ts#L23)

Coordinates video volume behavior for this View.

## Parameters

### \_\_namedParameters

[`VideoVolumeOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoVolume/InternalDeclarations/type-aliases/VideoVolumeOptions/)

## Returns

`object`

### flushVolumePersistence

> **flushVolumePersistence**: () => `void`

#### Returns

`void`

### updateVolume

> **updateVolume**: (`next`, `persist`) => `void`

#### Parameters

##### next

`number`

##### persist?

`boolean` = `true`

#### Returns

`void`
