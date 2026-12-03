---
title: "resolveGlobalLocale()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Chooses an effective language from an application's locale and a declaration."
displayPath: "Main/Functional/Bundle/Provider/ProviderLocale"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderLocale/functions/resolveGlobalLocale.md"
symbolKind: "Function"
---
> **resolveGlobalLocale**(`appLocale`, `supportedLocales`, `defaultLocale`): `string`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderLocale.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderLocale.ts#L31)

Chooses an effective language from an application's locale and a declaration.

## Parameters

### appLocale

`string`

Application locale or the system sentinel.

### supportedLocales

readonly `string`[] \| `undefined`

Declared locales; absent/empty lists inherit the app locale.

### defaultLocale

`string` \| `undefined`

Fallback when no exact or language-prefix match exists; inherit
or an absent value falls back to the app locale.

## Returns

`string`

The declared exact match, language-prefix match or fallback locale.

## Remarks

Matching is case-insensitive. The system sentinel passes through unchanged;
this function does not query the operating system.
