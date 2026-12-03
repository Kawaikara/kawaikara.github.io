---
title: "SitePictureInPictureDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site picture in picture descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SitePictureInPictureDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:211](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L211)

Describes the site picture in picture descriptor contract.

## Properties

### ~~contentOverlaySelectors?~~

> `readonly` `optional` **contentOverlaySelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:239](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L239)

Page-rendered overlays that remain visible above the video in unified PiP.

#### Deprecated

Implement createPictureInPictureSubtitleController instead.
Retained for existing external bundles; built-in Providers use the method API.

### enabled?

> `readonly` `optional` **enabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:218](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L218)

Exposes Kawaikara's unified PiP action for this provider. Disable it for
integrations that never present video (for example, books or music-only
services). Route-level eligibility still belongs in
allowPictureInPicture().

***

### pageControlSelectors?

> `readonly` `optional` **pageControlSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:233](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L233)

Provider-specific selectors added to Kawaikara's generic PiP controls.

***

### pageRequestPolicy?

> `readonly` `optional` **pageRequestPolicy?**: `"allow"` \| `"block"` \| `"transient"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;allow&quot; | &quot;block&quot; | &quot;transient&quot;</code></span>

Defined in: [packages/site-api/src/Provider.ts:231](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L231)

Controls page-originated HTML video PiP requests while page controls are
suppressed. `block` is the default. `transient` lets a site's automatic
request enter briefly and then closes it, preserving SPA enter/leave
cleanup hooks without exposing a second user-controlled PiP lifecycle.

***

### suppressPageControls?

> `readonly` `optional` **suppressPageControls?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:224](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L224)

Hides and disables the Provider page's own PiP controls so every PiP
transition stays inside Kawaikara's unified window lifecycle. Defaults to
true independently of whether the Provider exposes Kawaikara PiP.
