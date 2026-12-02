---
title: "PictureInPictureSubtitleController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "A Provider-owned adapter, created once per active PiP player frame."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L2)

A Provider-owned adapter, created once per active PiP player frame.

## Methods

### dispose()

> **dispose**(): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L6)

Restore changed styles and release observers/listeners. Must be idempotent.

#### Returns

`void` \| `Promise`\<`void`\>

### setScale()

> **setScale**(`scale`): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L4)

Apply an absolute multiplier (1 = the player's original subtitle size).

#### Parameters

##### scale

`number`

#### Returns

`void` \| `Promise`\<`void`\>
