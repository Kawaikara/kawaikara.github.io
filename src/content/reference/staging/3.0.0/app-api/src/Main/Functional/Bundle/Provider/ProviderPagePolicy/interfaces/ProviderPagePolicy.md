---
title: "ProviderPagePolicy"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Installed policy operations owned by one Provider activation."
displayPath: "Main/Functional/Bundle/Provider/ProviderPagePolicy"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderPagePolicy/interfaces/ProviderPagePolicy.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts#L36)

Installed policy operations owned by one Provider activation.

## Properties

### disposable?

> `readonly` `optional` **disposable?**: [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/"><code>Disposable</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts#L38)

Releases the registered page script.

### refresh

> `readonly` **refresh**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts:40](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderPagePolicy.ts#L40)

Applies the policy after the Provider document has loaded.

#### Returns

`Promise`\<`void`\>
