---
title: "resolveProviderBrowserProfile()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Selects the storage runtime for a Provider using the current profile assignment."
displayPath: "Main/Functional/Bundle/Provider/ProviderBrowserProfiles"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles/functions/resolveProviderBrowserProfile.md"
symbolKind: "Function"
---
> **resolveProviderBrowserProfile**(`registration`, `preferences`, `profiles`): [`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:96](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts#L96)

Selects the storage runtime for a Provider using the current profile assignment.

## Parameters

### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)

Provider metadata and owning Bundle identifier.

### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Current per-Provider assignments and user-created profiles.

### profiles

`ReadonlyMap`\<`string`, [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)\>

Available Bundle-owned profiles keyed by qualified identifier.

## Returns

[`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

An isolated runtime for an explicit isolated assignment; otherwise the valid
assigned profile, then the declared Bundle default, then an isolated fallback.

## Remarks

A missing saved assignment falls through without modifying preferences.
This resolves partition identity only; it does not create a Session or reload a site.
