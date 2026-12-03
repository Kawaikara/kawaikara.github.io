---
title: "ApplicationUpdateCheckResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the application update check result contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/ApplicationUpdateCheckResult.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:636](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L636)

Describes the application update check result contract.

## Properties

### channel

> `readonly` **channel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Common/IPC.ts:640](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L640)

The channel value.

### currentVersion

> `readonly` **currentVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:642](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L642)

The current version value.

***

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:646](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L646)

The error value.

***

### latestVersion?

> `readonly` `optional` **latestVersion?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:644](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L644)

The latest version value.

***

### status

> `readonly` **status**: [`UpdateCheckStatus`](/api/staging/3.0.0/app/Common/IPC/type-aliases/UpdateCheckStatus/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/UpdateCheckStatus/"><code>UpdateCheckStatus</code></a></span>

Defined in: [src/Common/IPC.ts:638](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L638)

The status value.
