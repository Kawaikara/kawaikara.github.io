---
title: "ProviderConstructor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Constructor accepted by the Provider loader, plus optional static integrations that can run without opening a viewer. Instance creation receives the host-owned SiteContext."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/type-aliases/ProviderConstructor.md"
symbolKind: "Type Alias"
---
> **ProviderConstructor** = [`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/)

Defined in: [packages/site-api/src/Provider.ts:591](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L591)

Constructor accepted by the Provider loader, plus optional static integrations
that can run without opening a viewer. Instance creation receives the host-owned
SiteContext.

> **new ProviderConstructor**(`context`): [`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/)

Creates the viewer instance only when Kawaikara opens the Provider.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)

## Returns

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/)

## Properties

### externalAppIntegrations?

> `readonly` `optional` **externalAppIntegrations?**: readonly [`ExternalAppIntegration`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppIntegration/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppIntegration/"><code>readonly ExternalAppIntegration[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:595](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L595)

App integrations owned by this Provider; IDs must also appear in its manifest.

## Methods

### onDownload()?

> `optional` **onDownload**(`url`, `context`): `Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderDownloadResult/)\>

Defined in: [packages/site-api/src/Provider.ts:602](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L602)

Handles a declared download action without constructing a viewer instance.

#### Parameters

##### url

`string`

HTTPS source validated against this Provider's declared hosts.

##### context

[`ProviderDownloadContext`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderDownloadContext/)

External-app discovery and dispatch only; no native launch authority.

#### Returns

`Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderDownloadResult/)\>

The app selected by this Provider and its handoff outcome.

### onWebExtensionAction()?

> `optional` **onWebExtensionAction**(`request`): `Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionResult/)\>

Defined in: [packages/site-api/src/Provider.ts:607](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L607)

Optional desktop handler for browser actions, callable without loading a viewer.

#### Parameters

##### request

[`WebExtensionInvocation`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionInvocation/)

#### Returns

`Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionResult/)\>
