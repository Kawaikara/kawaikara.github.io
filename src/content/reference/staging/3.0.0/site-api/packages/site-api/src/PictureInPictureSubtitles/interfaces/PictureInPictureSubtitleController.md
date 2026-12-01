---
title: "PictureInPictureSubtitleController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "Defined in: packages/site-api/src/PictureInPictureSubtitles.ts:2"
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController.md"
symbolKind: "Interface"
---
A Provider-owned adapter, created once per active PiP player frame.

## Methods

### dispose()

> **dispose**(): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:6](https://github.com/fabyday/kawaikara/blob/8d72d56/PictureInPictureSubtitles.ts#L6)

Restore changed styles and release observers/listeners. Must be idempotent.

#### Returns

`void` \| `Promise`\<`void`\>

### setScale()

> **setScale**(`scale`): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:4](https://github.com/fabyday/kawaikara/blob/8d72d56/PictureInPictureSubtitles.ts#L4)

Apply an absolute multiplier (1 = the player's original subtitle size).

#### Parameters

##### scale

`number`

#### Returns

`void` \| `Promise`\<`void`\>
