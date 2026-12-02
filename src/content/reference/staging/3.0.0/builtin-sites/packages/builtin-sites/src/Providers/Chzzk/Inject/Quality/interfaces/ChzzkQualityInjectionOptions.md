---
title: "ChzzkQualityInjectionOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "CHZZK quality-menu page-world implementation. ChzzkProvider.beforeLoad() in Providers/Chzzk/Provider.ts constructs the action URLs and registers createChzzkQualityEnhancementScript() with SitePagePipeline. No Main-process Manager or other Provider executes this injection."
displayPath: "Providers/Chzzk/Inject/Quality"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Inject/Quality/interfaces/ChzzkQualityInjectionOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts#L10)

CHZZK quality-menu page-world implementation. ChzzkProvider.beforeLoad() in
Providers/Chzzk/Provider.ts constructs the action URLs and registers
createChzzkQualityEnhancementScript() with SitePagePipeline. No Main-process
Manager or other Provider executes this injection.

## Properties

### disableBypassActionUrl

> `readonly` **disableBypassActionUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts#L16)

The disable bypass action URL value.

### enable720BypassActionUrl

> `readonly` **enable720BypassActionUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts#L14)

Whether the enable720 bypass action URL option is enabled.

***

### enableBypassActionUrl

> `readonly` **enableBypassActionUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Inject/Quality.ts#L12)

Whether the enable bypass action URL option is enabled.
