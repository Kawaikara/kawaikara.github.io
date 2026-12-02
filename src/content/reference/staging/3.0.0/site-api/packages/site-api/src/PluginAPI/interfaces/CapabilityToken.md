---
title: "CapabilityToken\\"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "A versioned, typed contract shared within one active Provider instance."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/CapabilityToken.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PluginAPI.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L16)

A versioned, typed contract shared within one active Provider instance.

## Type Parameters

### T

`T` *extends* `object`

## Properties

### contract?

> `readonly` `optional` **contract?**: `T`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>T</code></span>

Defined in: [packages/site-api/src/PluginAPI.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L22)

Compile-time contract witness; never read at runtime.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L18)

Stable, namespaced contract identifier.

***

### version

> `readonly` **version**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L20)

Incompatible contracts must use a different version.
