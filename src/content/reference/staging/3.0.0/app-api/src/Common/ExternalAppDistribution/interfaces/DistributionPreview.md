---
title: "DistributionPreview"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Safe renderer preview; source metadata does not declare installation/liveness."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/DistributionPreview.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:69](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L69)

Safe renderer preview; source metadata does not declare installation/liveness.

## Properties

### action

> `readonly` **action**: `"install"` \| `"download"` \| `"guide"` \| `"unsupported"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;install&quot; | &quot;download&quot; | &quot;guide&quot; | &quot;unsupported&quot;</code></span>

Defined in: [src/Common/ExternalAppDistribution.ts:83](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L83)

Capabilities of this local host, not instructions from the server.

### cached

> `readonly` **cached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:81](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L81)

Indicates the last verified document is being used offline.

***

### descriptor

> `readonly` **descriptor**: [`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/"><code>ExternalAppDistribution</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:75](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L75)

Validated public descriptor.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L79)

Safe PNG data URL from the presentation cache.

***

### sourceUrl

> `readonly` **sourceUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L73)

User-selected source, displayed before any installation.

***

### target?

> `readonly` `optional` **target?**: [`DistributionTarget`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/"><code>DistributionTarget</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:77](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L77)

Native target chosen by Main; absent if this environment is unsupported.

***

### token

> `readonly` **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L71)

Opaque Main-owned selection used for subsequent actions.
