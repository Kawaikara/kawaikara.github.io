---
title: "ProviderConstructor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Constructor accepted by the Provider loader, plus optional static integrations that can run without opening a viewer. Instance creation receives the host-owned SiteContext."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderConstructor.md"
symbolKind: "Type Alias"
---
> **ProviderConstructor** = [`AbstractProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/AbstractProvider/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:407](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L407)

Constructor accepted by the Provider loader, plus optional static integrations
that can run without opening a viewer. Instance creation receives the host-owned
SiteContext.

> **new ProviderConstructor**(`context`): [`AbstractProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/AbstractProvider/)

Creates the viewer instance only when Kawaikara opens the Provider.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

## Returns

[`AbstractProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/AbstractProvider/)

## Properties

### externalAppIntegrations?

> `readonly` `optional` **externalAppIntegrations?**: readonly [`ExternalAppIntegration`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppIntegration/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppIntegration/"><code>readonly ExternalAppIntegration[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:411](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L411)

App integrations owned by this Provider; IDs must also appear in its manifest.

## Methods

### onDownload()?

> `optional` **onDownload**(`url`, `context`): `Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/)\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:418](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L418)

Handles a declared download action without constructing a viewer instance.

#### Parameters

##### url

`string`

HTTPS source validated against this Provider's declared hosts.

##### context

[`ProviderDownloadContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadContext/)

External-app discovery and dispatch only; no native launch authority.

#### Returns

`Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderDownloadResult/)\>

The app selected by this Provider and its handoff outcome.

### onWebExtensionAction()?

> `optional` **onWebExtensionAction**(`request`): `Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:420](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L420)

Optional desktop handler for browser actions, callable without loading a viewer.

#### Parameters

##### request

[`WebExtensionInvocation`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionInvocation/)

#### Returns

`Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>
