---
title: "DistributionTarget"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "One platform/architecture variant, optionally providing instructions only."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/DistributionTarget.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L35)

One platform/architecture variant, optionally providing instructions only.

## Properties

### arch

> `readonly` **arch**: `"arm64"` \| `"x64"` \| `"ia32"` \| `"arm"` \| `"universal"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;arm64&quot; | &quot;x64&quot; | &quot;ia32&quot; | &quot;arm&quot; | &quot;universal&quot;</code></span>

Defined in: [src/Common/ExternalAppDistribution.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L39)

Exact process architecture, or universal fallback.

### artifact?

> `readonly` `optional` **artifact?**: [`DistributionArtifact`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionArtifact/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionArtifact/"><code>DistributionArtifact</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L45)

Optional verified download.

***

### connection?

> `readonly` `optional` **connection?**: [`DistributionConnection`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionConnection/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionConnection/"><code>DistributionConnection</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L47)

Optional complete override of the common connection information.

***

### guideUrl?

> `readonly` `optional` **guideUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L43)

OS-specific installation instructions, overriding the common page.

***

### os

> `readonly` **os**: [`DistributionPlatform`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionPlatform/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionPlatform/"><code>DistributionPlatform</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L37)

Native operating system.

***

### version?

> `readonly` `optional` **version?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L41)

Version of this variant.
