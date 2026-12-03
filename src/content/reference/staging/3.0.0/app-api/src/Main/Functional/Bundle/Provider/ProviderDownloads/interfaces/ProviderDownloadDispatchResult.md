---
title: "ProviderDownloadDispatchResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Host-resolved installation source; Provider return values cannot override it."
displayPath: "Main/Functional/Bundle/Provider/ProviderDownloads"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderDownloads/interfaces/ProviderDownloadDispatchResult.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderDownloads.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderDownloads.ts#L9)

Host-resolved installation source; Provider return values cannot override it.

## Extends

- [`ProviderDownloadResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/)

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:430](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L430)

Selected application, including when not installed.

#### Inherited from

[`ProviderDownloadResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/).[`appId`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/#appid)

### distributionUrl?

> `readonly` `optional` **distributionUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderDownloads.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderDownloads.ts#L11)

Manifest selected from the registered Provider descriptor.

***

### result

> `readonly` **result**: [`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/"><code>ExternalAppResult</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:432](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L432)

Handoff or action dispatch outcome.

#### Inherited from

[`ProviderDownloadResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/).[`result`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/#result)
