---
title: "BundleUpdateContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Values provided to a trusted Bundle update resolver when Update is clicked."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleUpdateContext.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L52)

Values provided to a trusted Bundle update resolver when Update is clicked.

## Properties

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:60](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L60)

The arch value.

### channel

> `readonly` **channel**: [`BundleReleaseChannel`](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleReleaseChannel/"><code>BundleReleaseChannel</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L56)

The channel value.

***

### currentVersion

> `readonly` **currentVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L54)

The current version value.

***

### platform

> `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L58)

The platform value.
