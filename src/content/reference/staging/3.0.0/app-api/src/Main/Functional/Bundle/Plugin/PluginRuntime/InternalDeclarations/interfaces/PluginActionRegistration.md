---
title: "PluginActionRegistration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:28"
displayPath: "Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginActionRegistration.md"
symbolKind: "Interface"
---
An action belongs to exactly one active Plugin.

## Properties

### handler

> `readonly` **handler**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:32](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L32)

Revocable handler supplied by PluginScope.

#### Returns

`void` \| `Promise`\<`void`\>

### owner

> `readonly` **owner**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:30](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L30)

Owner used for failure isolation.
