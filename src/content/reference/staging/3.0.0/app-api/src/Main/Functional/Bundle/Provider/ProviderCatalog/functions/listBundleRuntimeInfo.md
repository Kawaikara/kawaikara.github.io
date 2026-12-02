---
title: "listBundleRuntimeInfo()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Builds the application-facing Bundle settings catalog from committed registrations."
displayPath: "Main/Functional/Bundle/Provider/ProviderCatalog"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderCatalog/functions/listBundleRuntimeInfo.md"
symbolKind: "Function"
---
> **listBundleRuntimeInfo**(`bundles`, `context`): [`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:158](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L158)

Builds the application-facing Bundle settings catalog from committed registrations.

## Parameters

### bundles

`Iterable`\<[`RegisteredBundle`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/)\>

Registered Bundles to enumerate; the iterable is consumed once.

### context

[`ProviderCatalogContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/interfaces/ProviderCatalogContext/)

Provider/Plugin definitions, persisted settings and active Plugin states
captured for this projection. No live manager is required.

## Returns

[`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

Bundles sorted by display name, with Providers sorted by title. Attached
Plugins use captured runtime states for the active Provider and declared enablement otherwise.

## Remarks

Does not instantiate Providers, change preferences or write registry state.
Localized settings are copied for presentation; some immutable metadata collections
remain shared. Treat the entire result as read-only.
