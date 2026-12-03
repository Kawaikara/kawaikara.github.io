---
title: "ExternalAppApproval"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Settings-only registration prompt; no cookies or native paths are exposed."
displayPath: "Common/ExternalApps"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/ExternalApps/interfaces/ExternalAppApproval.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalApps.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L32)

Settings-only registration prompt; no cookies or native paths are exposed.

## Properties

### cookiePermission?

> `readonly` `optional` **cookiePermission?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L42)

Present only for a per-use cookie confirmation.

### descriptor

> `readonly` **descriptor**: [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/"><code>ExternalAppDescriptor</code></a></span>

Defined in: [src/Common/ExternalApps.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L36)

App-supplied declarations rendered as text.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L34)

Single-use decision identity.

***

### initialChoices?

> `readonly` `optional` **initialChoices?**: `Readonly`\<`Record`\<`string`, `"deny"` \| `"once"` \| `"always"`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, &quot;deny&quot; | &quot;once&quot; | &quot;always&quot;&gt;&gt;</code></a></span>

Defined in: [src/Common/ExternalApps.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L40)

Remembered durable decisions preselected when another permission needs renewed consent.

***

### provider?

> `readonly` `optional` **provider?**: [`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/"><code>ExternalAppProvider</code></a></span>

Defined in: [src/Common/ExternalApps.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/ExternalApps.ts#L38)

Provider whose resource is being authorized.
