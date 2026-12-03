---
title: "ExternalAppDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Registration declaration supplied by an external app's trusted transport adapter."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L23)

Registration declaration supplied by an external app's trusted transport adapter.

## Properties

### actions

> `readonly` **actions**: readonly [`ExternalAppAction`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppAction/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppAction/"><code>readonly ExternalAppAction[]</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L35)

Functions exported by this app's adapter.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L27)

Stable product identity.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L29)

App-supplied display name.

***

### permissions

> `readonly` **permissions**: readonly [`ExternalAppPermission`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppPermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppPermission/"><code>readonly ExternalAppPermission[]</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L33)

Individually approvable requests, including optional access.

***

### revision

> `readonly` **revision**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L31)

Changes whenever the adapter's behavior or protocol changes.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/ExternalApps.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L25)

Host descriptor format, independent of the app's action protocol.
