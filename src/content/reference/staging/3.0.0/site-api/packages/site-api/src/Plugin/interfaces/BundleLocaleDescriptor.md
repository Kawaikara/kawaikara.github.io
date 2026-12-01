---
title: "BundleLocaleDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:29"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleLocaleDescriptor.md"
symbolKind: "Interface"
---
Describes the bundle locale descriptor contract.

## Properties

### defaultLocale?

> `readonly` `optional` **defaultLocale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:33](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L33)

Falls back to the app locale when omitted or set to inherit.

### supportedLocales?

> `readonly` `optional` **supportedLocales?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:31](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L31)

The supported locales value.
