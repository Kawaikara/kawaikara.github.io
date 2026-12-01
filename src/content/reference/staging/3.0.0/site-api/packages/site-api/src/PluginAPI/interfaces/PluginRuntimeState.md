---
title: "PluginRuntimeState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Defined in: packages/site-api/src/PluginAPI.ts:100"
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginRuntimeState.md"
symbolKind: "Interface"
---
Actual execution state is independent from the persisted desired state.

## Properties

### enabled

> `readonly` **enabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:104](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L104)

Desired state for this Provider, even if activation failed.

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:108](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L108)

Diagnostic text, never HTML.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/PluginAPI.ts:102](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L102)

Registered Plugin identity.

***

### state

> `readonly` **state**: `"disabled"` \| `"failed"` \| `"active"` \| `"inactive"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;disabled&quot; | &quot;failed&quot; | &quot;active&quot; | &quot;inactive&quot;</code></span>

Defined in: [packages/site-api/src/PluginAPI.ts:106](https://github.com/fabyday/kawaikara/blob/8d72d56/PluginAPI.ts#L106)

Current App-managed execution state.
