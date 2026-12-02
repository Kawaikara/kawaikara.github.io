---
title: "listProviderMenuItems()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Projects registered Providers into menu entries and currently available panels."
displayPath: "Main/Functional/Bundle/Provider/ProviderCatalog"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderCatalog/functions/listProviderMenuItems.md"
symbolKind: "Function"
---
> **listProviderMenuItems**(`context`): [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:263](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L263)

Projects registered Providers into menu entries and currently available panels.

## Parameters

### context

[`ProviderCatalogContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/interfaces/ProviderCatalogContext/)

One registry/settings/runtime snapshot for all entries in this call.

## Returns

[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

Entries sorted by category, explicit order and title. Plugin panels require
matching scope, enablement and plugin-view permission; the active Provider also
requires the corresponding Plugin runtime state to be active.

## Remarks

Inactive Providers remain discoverable without being constructed or loaded.
The projection does not grant permissions or change Plugin activation.
