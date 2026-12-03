---
title: "SiteTransitionState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Application-owned feedback for queued Provider activation and native handoff."
displayPath: "Common/SiteTransition"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/SiteTransition/interfaces/SiteTransitionState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/SiteTransition.ts:2](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/SiteTransition.ts#L2)

Application-owned feedback for queued Provider activation and native handoff.

## Properties

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/SiteTransition.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/SiteTransition.ts#L10)

A failed transition's displayable error, rendered as inert text.

### phase

> `readonly` **phase**: `"failed"` \| `"ready"` \| `"loading"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;failed&quot; | &quot;ready&quot; | &quot;loading&quot;</code></span>

Defined in: [src/Common/SiteTransition.ts:8](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/SiteTransition.ts#L8)

Loading lifecycle, without pretending a network percentage is known.

***

### siteId

> `readonly` **siteId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/SiteTransition.ts:4](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/SiteTransition.ts#L4)

Requested Provider, independent of the page URL or browser session.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/SiteTransition.ts:6](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/SiteTransition.ts#L6)

Human-readable Provider title.
