---
title: "DistributionConnection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Connection information is advisory; adapters and permissions remain locally registered."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/DistributionConnection.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalAppDistribution.ts#L15)

Connection information is advisory; adapters and permissions remain locally registered.

## Properties

### guideUrl?

> `readonly` `optional` **guideUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalAppDistribution.ts#L23)

Public instructions for starting or connecting this application.

### launchScheme?

> `readonly` `optional` **launchScheme?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalAppDistribution.ts#L21)

Optional OS-registered application scheme; never executed from metadata.

***

### protocolVersion

> `readonly` **protocolVersion**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/ExternalAppDistribution.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalAppDistribution.ts#L17)

Version of the existing Kawaikara handshake.

***

### transport

> `readonly` **transport**: `"loopback"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;loopback&quot;</code></span>

Defined in: [src/Common/ExternalAppDistribution.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalAppDistribution.ts#L19)

Declared transport, not a remote endpoint or credential.
