---
title: "PictureInPictureSubtitleFrame"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Minimal frame contract, also usable by lifecycle tests without Electron."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/interfaces/PictureInPictureSubtitleFrame.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L15)

Minimal frame contract, also usable by lifecycle tests without Electron.

## Properties

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L17)

Current frame URL.

## Methods

### executeJavaScript()

> **executeJavaScript**(`source`, `userGesture?`): `Promise`\<`unknown`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L21)

Frame-local execution, never global privileged IPC.

#### Parameters

##### source

`string`

##### userGesture?

`boolean`

#### Returns

`Promise`\<`unknown`\>

### isDestroyed()

> **isDestroyed**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L19)

Whether navigation has destroyed this frame.

#### Returns

`boolean`
