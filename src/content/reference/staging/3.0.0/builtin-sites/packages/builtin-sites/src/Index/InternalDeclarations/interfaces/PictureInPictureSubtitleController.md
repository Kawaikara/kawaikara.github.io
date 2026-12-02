---
title: "PictureInPictureSubtitleController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "A Provider-owned adapter, created once per active PiP player frame."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L2)

A Provider-owned adapter, created once per active PiP player frame.

## Methods

### dispose()

> **dispose**(): `void` \| `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L6)

Restore changed styles and release observers/listeners. Must be idempotent.

#### Returns

`void` \| `Promise`\<`void`\>

### setScale()

> **setScale**(`scale`): `void` \| `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L4)

Apply an absolute multiplier (1 = the player's original subtitle size).

#### Parameters

##### scale

`number`

#### Returns

`void` \| `Promise`\<`void`\>
