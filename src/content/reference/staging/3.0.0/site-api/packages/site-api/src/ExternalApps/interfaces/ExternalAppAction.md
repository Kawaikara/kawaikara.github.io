---
title: "ExternalAppAction"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "An adapter-owned function, with no built-in media/download semantics."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppAction.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L15)

An adapter-owned function, with no built-in media/download semantics.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L17)

Function name chosen by the external app.

### permissions

> `readonly` **permissions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L19)

Grants required to enable this action; other declared permissions remain optional.
