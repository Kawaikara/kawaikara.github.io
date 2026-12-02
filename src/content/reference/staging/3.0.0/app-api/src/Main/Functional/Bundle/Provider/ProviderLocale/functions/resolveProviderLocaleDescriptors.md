---
title: "resolveProviderLocaleDescriptors()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Resolves Provider UI text from explicit declarations and Locale resource keys."
displayPath: "Main/Functional/Bundle/Provider/ProviderLocale"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderLocale/functions/resolveProviderLocaleDescriptors.md"
symbolKind: "Function"
---
> **resolveProviderLocaleDescriptors**(`metadata`, `localization`, `providerId`): [`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderLocale.ts:67](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderLocale.ts#L67)

Resolves Provider UI text from explicit declarations and Locale resource keys.

## Parameters

### metadata

[`UnresolvedProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderLocale/InternalDeclarations/type-aliases/UnresolvedProviderMetadata/)

Merged decorator/manifest metadata before locale references are resolved.

### localization

`Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\> \| `undefined`

Loaded Provider locale resources; may be absent when labels are explicit.

### providerId

`string`

Stable Provider identifier used in validation diagnostics.

## Returns

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Effective Provider metadata with menu, shortcut, settings and browser labels resolved.

## Throws

When required text or a required locale reference cannot be resolved.

## Remarks

Explicit localized text remains supported for third-party Providers. This
function reads the supplied resource object only; loading Locale files belongs to the loader.
