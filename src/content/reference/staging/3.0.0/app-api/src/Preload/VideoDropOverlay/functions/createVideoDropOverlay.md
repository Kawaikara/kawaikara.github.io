---
title: "createVideoDropOverlay()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Preload"
description: "App-owned drop feedback, isolated from each Provider's page styles."
displayPath: "Preload/VideoDropOverlay"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Preload/VideoDropOverlay/functions/createVideoDropOverlay.md"
symbolKind: "Function"
---
> **createVideoDropOverlay**(): `object`

Defined in: [src/Preload/VideoDropOverlay.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Preload/VideoDropOverlay.ts#L12)

App-owned drop feedback, isolated from each Provider's page styles.

## Returns

### setMessages()

> **setMessages**(`messages`): `void`

Receives translated strings resolved exclusively by Main.

#### Parameters

##### messages

[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

#### Returns

`void`

### show()

> **show**(`next`): `void`

Changes only visual state, not playback or app focus.

#### Parameters

##### next

`"hidden"` \| `"failed"` \| `"dragging"` \| `"opening"` \| `"ambiguous"`

#### Returns

`void`
