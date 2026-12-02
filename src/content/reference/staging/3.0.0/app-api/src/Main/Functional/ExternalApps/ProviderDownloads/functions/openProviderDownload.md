---
title: "openProviderDownload()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Connects Provider-owned download selection to the existing companion setup view."
displayPath: "Main/Functional/ExternalApps/ProviderDownloads"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ProviderDownloads/functions/openProviderDownload.md"
symbolKind: "Function"
---
> **openProviderDownload**(`sites`, `viewer`, `providerId`, `url`, `focusSetup?`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Defined in: [src/Main/Functional/ExternalApps/ProviderDownloads.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderDownloads.ts#L15)

Connects Provider-owned download selection to the existing companion setup view.

## Parameters

### sites

`Pick`\<[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/), `"requestDownload"` \| `"load"` \| `"getActiveProviderId"`\>

Provider download dispatch and internal-view navigation.

### viewer

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"viewer"`\>

Presentation owners; no window is changed on successful handoff.

### providerId

`string`

Provider selected by the trusted caller/browser declaration.

### url

`string`

HTTPS source, further constrained to the Provider by the dispatcher.

### focusSetup?

`boolean` = `false`

Whether a browser-originated missing-app request should foreground setup.

## Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

The selected application's acceptance result.

## Throws

Invalid sources, unsupported requests and launch failures; none opens setup.
