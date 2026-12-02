---
title: "listProviderWebExtensions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Publishes static browser descriptors for every registered Provider that declares them."
displayPath: "Main/Functional/Bundle/Provider/ProviderCatalog"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderCatalog/functions/listProviderWebExtensions.md"
symbolKind: "Function"
---
> **listProviderWebExtensions**(`providers`): [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:318](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L318)

Publishes static browser descriptors for every registered Provider that declares them.

## Parameters

### providers

`Iterable`\<[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)\>

Current Provider registrations, including inactive Providers.

## Returns

[`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

Browser descriptors sorted by Provider ID, with declared hosts and supported
HTTPS/data-image icons. Providers without browser descriptors are omitted.

## Remarks

Does not connect an extension or grant browser permissions. Nested descriptor
objects can be shared with registered metadata and must be treated as read-only.
