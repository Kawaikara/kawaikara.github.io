---
title: "ProviderPictureInPictureSession"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PictureInPictureSubtitles.ts#L42)

App-owned, frame-scoped capabilities. No Electron or remote-page DOM handles.

## Properties

### page?

> `readonly` `optional` **page?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PictureInPictureSubtitles.ts#L50)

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

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PictureInPictureSubtitles.ts#L44)

URL of the actual player frame, which may differ from the viewer URL.

## Methods

### createDomSubtitleController()

> **createDomSubtitleController**(`options?`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/)

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PictureInPictureSubtitles.ts#L46)

Create the standard reversible DOM/WebVTT adapter.

#### Parameters

##### options?

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/)
