---
title: "ActiveSubtitles"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One controller and its frame-scoped cleanup boundary."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/InternalDeclarations/interfaces/ActiveSubtitles.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L50)

One controller and its frame-scoped cleanup boundary.

## Properties

### controller

> `readonly` **controller**: [`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/"><code>PictureInPictureSubtitleController | undefined</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L52)

Provider adapter.

## Methods

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:54](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L54)

Clean up all convenience adapters even if a custom adapter throws.

#### Returns

`Promise`\<`void`\>
