---
title: "DeveloperLinksProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the developer links props contract."
displayPath: "Renderer/View/Preference/DeveloperLinks"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/DeveloperLinks/interfaces/DeveloperLinksProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/DeveloperLinks.tsx:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/DeveloperLinks.tsx#L32)

Describes the developer links props contract.

## Properties

### messages

> `readonly` **messages**: [`DeveloperLinkMessages`](/api/staging/3.0.0/app/Renderer/View/Preference/DeveloperLinks/interfaces/DeveloperLinkMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Preference/DeveloperLinks/interfaces/DeveloperLinkMessages/"><code>DeveloperLinkMessages</code></a></span>

Defined in: [src/Renderer/View/Preference/DeveloperLinks.tsx:34](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/DeveloperLinks.tsx#L34)

The messages value.

### onOpen

> `readonly` **onOpen**: (`id`) => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(id) =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/DeveloperLinks.tsx:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/DeveloperLinks.tsx#L38)

Callback used to handle on open.

#### Parameters

##### id

[`ApplicationLinkId`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLinkId/)

#### Returns

`void` \| `Promise`\<`void`\>

***

### youtubeStatus?

> `readonly` `optional` **youtubeStatus?**: [`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/"><code>DeveloperYouTubeStatus</code></a></span>

Defined in: [src/Renderer/View/Preference/DeveloperLinks.tsx:36](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/DeveloperLinks.tsx#L36)

The YouTube status value.
