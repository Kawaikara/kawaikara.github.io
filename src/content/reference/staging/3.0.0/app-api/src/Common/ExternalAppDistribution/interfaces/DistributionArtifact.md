---
title: "DistributionArtifact"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Downloadable release artifact for one target."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/DistributionArtifact.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L26)

Downloadable release artifact for one target.

## Properties

### format

> `readonly` **format**: [`DistributionFormat`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionFormat/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionFormat/"><code>DistributionFormat</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L32)

Native package/container format.

### sha256

> `readonly` **sha256**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L30)

Exact SHA-256 digest of the distributed bytes.

***

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L28)

Public HTTPS download URL.
