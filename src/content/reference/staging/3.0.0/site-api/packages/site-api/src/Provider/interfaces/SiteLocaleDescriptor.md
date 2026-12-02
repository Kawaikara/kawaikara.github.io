---
title: "SiteLocaleDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site locale descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteLocaleDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:190](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L190)

Describes the site locale descriptor contract.

## Properties

### defaultLocale?

> `readonly` `optional` **defaultLocale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:196](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L196)

Falls back to the containing plugin locale when omitted or set to inherit.

### resource?

> `readonly` `optional` **resource?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:192](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L192)

Provider-relative JSON resource containing locale -> message key -> text.

***

### supportedLocales?

> `readonly` `optional` **supportedLocales?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:194](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L194)

Locales the site integration can receive through SiteContext.locale.
