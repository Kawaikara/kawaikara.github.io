---
title: "BundleRuntimeInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the bundle runtime info contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/BundleRuntimeInfo.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:367](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L367)

Describes the bundle runtime info contract.

## Properties

### browserProfiles

> `readonly` **browserProfiles**: readonly [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/"><code>readonly BrowserProfileInfo[]</code></a></span>

Defined in: [src/Common/IPC.ts:387](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L387)

The browser profiles value.

### defaultLocale

> `readonly` **defaultLocale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:385](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L385)

The default locale value.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:375](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L375)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:371](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L371)

The ID value.

***

### kind

> `readonly` **kind**: `"bundle"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bundle&quot;</code></span>

Defined in: [src/Common/IPC.ts:369](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L369)

The kind value.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:373](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L373)

The name value.

***

### pluginCount

> `readonly` **pluginCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:381](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L381)

The plugin count value.

***

### providerCount

> `readonly` **providerCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:379](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L379)

The provider count value.

***

### providers

> `readonly` **providers**: readonly [`ProviderRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ProviderRuntimeInfo/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ProviderRuntimeInfo/"><code>readonly ProviderRuntimeInfo[]</code></a></span>

Defined in: [src/Common/IPC.ts:389](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L389)

The providers value.

***

### supportedLocales

> `readonly` **supportedLocales**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:383](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L383)

The supported locales value.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:377](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L377)

The version value.
