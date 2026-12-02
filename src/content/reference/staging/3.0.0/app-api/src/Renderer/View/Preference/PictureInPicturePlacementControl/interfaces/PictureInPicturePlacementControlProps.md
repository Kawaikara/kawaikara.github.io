---
title: "PictureInPicturePlacementControlProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the picture in picture placement control props contract."
displayPath: "Renderer/View/Preference/PictureInPicturePlacementControl"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/PictureInPicturePlacementControl/interfaces/PictureInPicturePlacementControlProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L44)

Describes the picture in picture placement control props contract.

## Properties

### disabled?

> `readonly` `optional` **disabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L46)

Whether the disabled option is enabled.

### displays

> `readonly` **displays**: readonly [`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/"><code>readonly DisplayInfo[]</code></a></span>

Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L48)

The displays value.

***

### messages

> `readonly` **messages**: [`PictureInPicturePlacementControlMessages`](/api/staging/3.0.0/app/Renderer/View/Preference/PictureInPicturePlacementControl/interfaces/PictureInPicturePlacementControlMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Preference/PictureInPicturePlacementControl/interfaces/PictureInPicturePlacementControlMessages/"><code>PictureInPicturePlacementControlMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L50)

The messages value.

***

### onChange

> `readonly` **onChange**: (`value`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(value) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L54)

Callback used to handle on change.

#### Parameters

##### value

[`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/)

#### Returns

`void`

***

### value

> `readonly` **value**: [`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/"><code>PictureInPicturePlacementPreference</code></a></span>

Defined in: [src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/PictureInPicturePlacementControl.tsx#L52)

The value value.
