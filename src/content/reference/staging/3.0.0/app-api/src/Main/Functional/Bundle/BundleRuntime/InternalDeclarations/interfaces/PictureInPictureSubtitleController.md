---
title: "PictureInPictureSubtitleController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "A Provider-owned adapter, created once per active PiP player frame."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:2](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L2)

A Provider-owned adapter, created once per active PiP player frame.

## Methods

### dispose()

> **dispose**(): `void` \| `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:6](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L6)

Restore changed styles and release observers/listeners. Must be idempotent.

#### Returns

`void` \| `Promise`\<`void`\>

### setScale()

> **setScale**(`scale`): `void` \| `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:4](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L4)

Apply an absolute multiplier (1 = the player's original subtitle size).

#### Parameters

##### scale

`number`

#### Returns

`void` \| `Promise`\<`void`\>
