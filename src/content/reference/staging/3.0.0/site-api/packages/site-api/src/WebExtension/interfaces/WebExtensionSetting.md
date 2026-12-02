---
title: "WebExtensionSetting"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Provider-declared boolean setting rendered by the adapter."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionSetting.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L33)

Provider-declared boolean setting rendered by the adapter.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L37)

Initial value when the Provider is enabled.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L35)

Provider-local stable key.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L19)

Fallback text, or a locale reference resolved by Kawaikara before publication.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L21)

Optional inline translations; built-in Providers keep these in locale.json.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionLabel/#translations)
