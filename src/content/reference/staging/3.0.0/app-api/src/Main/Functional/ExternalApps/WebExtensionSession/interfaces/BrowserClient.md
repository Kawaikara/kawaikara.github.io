---
title: "BrowserClient"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Independent authorization for one browser installation/profile."
displayPath: "Main/Functional/ExternalApps/WebExtensionSession"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionSession/interfaces/BrowserClient.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L18)

Independent authorization for one browser installation/profile.

## Properties

### client

> **client**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L22)

The client value.

### extension?

> `optional` **extension?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L32)

The extension value.

#### browser

> **browser**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The browser value.

#### browserVersion?

> `optional` **browserVersion?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The browser version value.

#### connectionMode?

> `optional` **connectionMode?**: `"development"` \| `"production"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;development&quot; | &quot;production&quot;</code></span>

The connection mode value.

#### cpu?

> `optional` **cpu?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The cpu value.

#### development

> **development**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Whether the development option is enabled.

#### icon?

> `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The icon value.

#### name?

> `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The name value.

#### os?

> `optional` **os?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The OS value.

#### osVersion?

> `optional` **osVersion?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The OS version value.

#### version

> **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The version value.

***

### grants

> **grants**: [`Grant`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant/"><code>Grant[]</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L28)

The grants value.

***

### id

> **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L20)

The ID value.

***

### instance?

> `optional` **instance?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L24)

The instance value.

***

### revoked?

> `optional` **revoked?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L30)

Whether the revoked option is enabled.

***

### token

> **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L26)

The token value.
