---
title: "dispatchProviderDownload()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Authorizes a declared static download handler without activating the Provider."
displayPath: "Main/Functional/Bundle/Provider/ProviderDownloads"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderDownloads/functions/dispatchProviderDownload.md"
symbolKind: "Function"
---
> **dispatchProviderDownload**(`registration`, `url`, `apps`, `isRegistered`, `getPartition`, `readCookies?`): `Promise`\<[`ProviderDownloadDispatchResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderDownloads/interfaces/ProviderDownloadDispatchResult/)\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderDownloads.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderDownloads.ts#L25)

Authorizes a declared static download handler without activating the Provider.

## Parameters

### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/) \| `undefined`

Current trusted registration; undefined rejects the request.

### url

`string`

HTTPS source constrained to this registration's declared address hosts.

### apps

[`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/) \| `undefined`

Read/request facade for native applications; undefined rejects the request.

### isRegistered

() => `boolean`

Rechecked before each app operation to revoke unloaded/replaced Bundles.

### getPartition

() => `string`

Resolves the current selected Provider profile; changes revoke saved resource access.

### readCookies?

(`partition`, `url`) => `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Injected native cookie reader; omission denies cookie requests.

## Returns

`Promise`\<[`ProviderDownloadDispatchResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderDownloads/interfaces/ProviderDownloadDispatchResult/)\>

The Provider's selected application and handoff outcome.

## Throws

Missing authority, mismatched sources, retired registrations and handler failures.
