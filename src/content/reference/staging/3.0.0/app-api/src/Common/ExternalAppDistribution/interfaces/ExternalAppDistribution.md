---
title: "ExternalAppDistribution"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Public, data-only document independent of registration/permission declarations."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L50)

Public, data-only document independent of registration/permission declarations.

## Properties

### connection?

> `readonly` `optional` **connection?**: [`DistributionConnection`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionConnection/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionConnection/"><code>DistributionConnection</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L64)

Common connection declaration.

### guideUrl?

> `readonly` `optional` **guideUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:62](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L62)

Common installation guide used when a target has no specific guide.

***

### homepage?

> `readonly` `optional` **homepage?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L60)

Public product page.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L58)

Optional public image URL; decoded and cached by Main.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L54)

Stable product ID; an ID alone does not authenticate a publisher.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L56)

Display text, not markup.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [src/Common/ExternalAppDistribution.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L52)

Distribution schema version; unknown versions are rejected.

***

### targets

> `readonly` **targets**: readonly [`DistributionTarget`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/"><code>readonly DistributionTarget[]</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:66](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L66)

Available OS/CPU variants in preference order; exact CPU wins over universal.
