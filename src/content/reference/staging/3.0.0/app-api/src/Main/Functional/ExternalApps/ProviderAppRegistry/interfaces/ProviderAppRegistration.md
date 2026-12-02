---
title: "ProviderAppRegistration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validated Provider ownership inputs supplied by Bundle registration."
displayPath: "Main/Functional/ExternalApps/ProviderAppRegistry"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ProviderAppRegistry/interfaces/ProviderAppRegistration.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L15)

Validated Provider ownership inputs supplied by Bundle registration.

## Properties

### declared

> `readonly` **declared**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L19)

App identities explicitly declared in the Provider manifest.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L17)

Provider identity; not the external application's identity.

***

### integrations

> `readonly` **integrations**: readonly [`ExternalAppIntegration`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppIntegration/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppIntegration/"><code>readonly ExternalAppIntegration[]</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L21)

Protocol adapters shipped in this Provider Bundle.
