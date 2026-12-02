---
title: "PluginManifest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Filesystem metadata owned by one Plugin directory."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginManifest.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:191](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L191)

Filesystem metadata owned by one Plugin directory.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:201](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L201)

The API version value.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:195](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L195)

The ID value.

***

### main

> `readonly` **main**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:203](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L203)

Compiled JavaScript entry relative to the Plugin directory.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:197](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L197)

The name value.

***

### providerIds?

> `readonly` `optional` **providerIds?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:205](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L205)

Omit for a Bundle-global Plugin.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:193](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L193)

The schema version value.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:199](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L199)

The version value.
