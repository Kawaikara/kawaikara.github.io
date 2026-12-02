---
title: "DistributionRecord"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Cached public presentation; intentionally separate from authenticated handshake icons and permissions."
displayPath: "Main/Functional/ExternalApps/Distribution/Repository"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Repository/interfaces/DistributionRecord.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L14)

Cached public presentation; intentionally separate from authenticated handshake icons and permissions.

## Properties

### cached

> `readonly` **cached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L20)

Whether the network failed and a verified cached document was used.

### descriptor

> `readonly` **descriptor**: [`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/"><code>ExternalAppDistribution</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L16)

Revalidated descriptor.

***

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L18)

Locally normalized PNG data URL.
