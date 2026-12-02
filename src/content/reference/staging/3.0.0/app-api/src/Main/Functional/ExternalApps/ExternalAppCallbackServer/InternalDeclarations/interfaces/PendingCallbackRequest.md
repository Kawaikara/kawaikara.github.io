---
title: "PendingCallbackRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Authentication and acknowledgment state for one launched request."
displayPath: "Main/Functional/ExternalApps/ExternalAppCallbackServer/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCallbackServer/InternalDeclarations/interfaces/PendingCallbackRequest.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L33)

Authentication and acknowledgment state for one launched request.

## Properties

### acknowledged

> **acknowledged**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L39)

Whether at least one valid event has arrived.

### acknowledgmentTimer

> **acknowledgmentTimer**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L43)

Timer used to report a missing initial response.

***

### host?

> `optional` **host?**: [`ExternalAppHost`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppHost/"><code>ExternalAppHost</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L35)

Invocation-scoped host resources; omitted when the app needs no protected resources.

***

### onEvent?

> `optional` **onEvent?**: [`ExternalAppCallbackEventHandler`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/type-aliases/ExternalAppCallbackEventHandler/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/type-aliases/ExternalAppCallbackEventHandler/"><code>ExternalAppCallbackEventHandler</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L37)

Adapter-owned validation and lifecycle semantics for this request.

***

### retentionTimer

> **retentionTimer**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L47)

Timer preventing abandoned requests from accumulating indefinitely.

***

### terminal?

> `optional` **terminal?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L41)

Whether terminal delivery has already started the fixed grace period.

***

### token

> **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L45)

Request-scoped bearer token.
