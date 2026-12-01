---
title: "ExternalAppPermission"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Defined in: packages/site-api/src/ExternalApps.ts:5"
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppPermission.md"
symbolKind: "Interface"
---
One independently approvable resource access declaration supplied by an adapter.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:7](https://github.com/fabyday/kawaikara/blob/8d72d56/ExternalApps.ts#L7)

Adapter-local identifier referenced by action requirements.

### kind

> `readonly` **kind**: [`ExternalAppPermissionKind`](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppPermissionKind/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppPermissionKind/"><code>ExternalAppPermissionKind</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:9](https://github.com/fabyday/kawaikara/blob/8d72d56/ExternalApps.ts#L9)

Host operation whose implementation remains inside Kawaikara.

***

### origins

> `readonly` **origins**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/ExternalApps.ts#L11)

Exact HTTPS origins; cookies never use a wildcard domain grant.
