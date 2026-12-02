---
title: "ProviderPictureInPictureSession"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderPictureInPictureSession.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L39)

App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles.

## Properties

### page?

> `readonly` `optional` **page?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L45)

Custom page scripts require the existing script-injection permission.

#### execute()

> **execute**\<`T`\>(`source`): `Promise`\<`T`\>

Execute only in this player frame; unavailable after session disposal.

##### Type Parameters

###### T

`T` = `unknown`

##### Parameters

###### source

`string`

##### Returns

`Promise`\<`T`\>

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L41)

URL of the actual player frame, which may differ from the viewer URL.

## Methods

### createDomSubtitleController()

> **createDomSubtitleController**(`options?`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L43)

Create the standard reversible DOM/WebVTT adapter.

#### Parameters

##### options?

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/)
