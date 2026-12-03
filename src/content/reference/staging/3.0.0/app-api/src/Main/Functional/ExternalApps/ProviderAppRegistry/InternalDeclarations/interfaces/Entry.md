---
title: "Entry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One app declaration with independently owned Provider protocol implementations."
displayPath: "Main/Functional/ExternalApps/ProviderAppRegistry/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ProviderAppRegistry/InternalDeclarations/interfaces/Entry.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L24)

One app declaration with independently owned Provider protocol implementations.

## Properties

### descriptor

> `readonly` **descriptor**: [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/"><code>ExternalAppDescriptor</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L26)

Detached declaration used to detect conflicting permission/action requirements.

### owners

> `readonly` **owners**: `Map`\<`string`, [`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/"><code>Map&lt;string, ExternalAppAdapter&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L30)

Each Provider retains its own app-specific request/event functions.

***

### protocol

> `readonly` **protocol**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L28)

Custom scheme shared by all integrations for this product.
