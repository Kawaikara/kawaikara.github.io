---
title: "PluginMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Describes the plugin metadata contract."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/PluginMetadata.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:99](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L99)

Describes the plugin metadata contract.

## Properties

### activation?

> `readonly` `optional` **activation?**: [`ProviderBooleanSettingDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderBooleanSettingDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/ProviderBooleanSettingDescriptor/"><code>ProviderBooleanSettingDescriptor</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:101](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L101)

Localized activation switch; omitted keys default to plugins.<id>.enabled.

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:109](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L109)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:105](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L105)

The ID value.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:107](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L107)

The name value.

***

### panels?

> `readonly` `optional` **panels?**: readonly [`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/"><code>readonly PluginViewPanelDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:113](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L113)

Sandboxed panels added to the selected Provider's shared PluginView area.

***

### providerIds?

> `readonly` `optional` **providerIds?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:111](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L111)

Omit to activate a Bundle-level Plugin for every Provider.

***

### settings?

> `readonly` `optional` **settings?**: readonly [`ProviderSettingDescriptor`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettingDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettingDescriptor/"><code>readonly ProviderSettingDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:103](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L103)

Plugin-owned settings, scoped by Provider; keys must be unique.
