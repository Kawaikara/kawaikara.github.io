---
title: "resolveProviderLocales()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Resolves application, Bundle and Provider language choices for an activation."
displayPath: "Main/Functional/Bundle/Provider/ProviderLocale"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderLocale/functions/resolveProviderLocales.md"
symbolKind: "Function"
---
> **resolveProviderLocales**(`appLocale`, `provider`, `bundle?`): [`SiteLocaleContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderLocale.ts:251](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderLocale.ts#L251)

Resolves application, Bundle and Provider language choices for an activation.

## Parameters

### appLocale

`string`

Current application locale or system sentinel.

### provider

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Effective Provider metadata containing its locale declaration.

### bundle?

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

Owning Bundle definition; omit to inherit the application locale at Bundle scope.

## Returns

[`SiteLocaleContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/)

The locale context passed to the Provider and its Plugins.

## Remarks

Resolves declarations only and does not read or persist preferences.
