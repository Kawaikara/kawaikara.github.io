---
title: "PluginRequestRegistration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Stable, synchronous request policy descriptor."
displayPath: "Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginRequestRegistration.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:36](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L36)

Stable, synchronous request policy descriptor.

## Properties

### handler

> `readonly` **handler**: (`request`) => [`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/"><code>(request) =&gt; SiteRequestRedirect | undefined</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L42)

Receives the original request, not another hook's redirect.

#### Parameters

##### request

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

### owner

> `readonly` **owner**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L38)

Owner used for failure isolation.

***

### priority

> `readonly` **priority**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L40)

Higher priority is consulted first.
