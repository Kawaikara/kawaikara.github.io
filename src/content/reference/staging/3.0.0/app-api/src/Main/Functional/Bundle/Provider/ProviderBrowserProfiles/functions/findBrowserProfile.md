---
title: "findBrowserProfile()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:64"
displayPath: "Main/Functional/Bundle/Provider/ProviderBrowserProfiles"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles/functions/findBrowserProfile.md"
symbolKind: "Function"
---
> **findBrowserProfile**(`id`, `preferences`, `profiles`): [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/) \| `undefined`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:64](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts#L64)

Looks up a qualified user or Bundle browser profile.

## Parameters

### id

`string`

Qualified plugin: or user: profile identifier.

### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Preference snapshot containing user-created profiles.

### profiles

`ReadonlyMap`\<`string`, [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)\>

Registered Bundle-owned profiles keyed by qualified identifier.

## Returns

[`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/) \| `undefined`

The matching profile, or undefined for a missing/unsupported identifier.

## Remarks

Bundle profile records may be returned by reference. Callers must not mutate them.
