---
title: "listProviderBrowserDataPartitions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:134"
displayPath: "Main/Functional/Bundle/Provider/ProviderBrowserProfiles"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles/functions/listProviderBrowserDataPartitions.md"
symbolKind: "Function"
---
> **listProviderBrowserDataPartitions**(`providers`, `preferences`, `profiles`): `string`[]

Defined in: [src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:134](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts#L134)

Enumerates known storage partitions for browser-data operations.

## Parameters

### providers

`Iterable`\<[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)\>

Registered Providers, including inactive ones.

### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Current profile assignments and user-created profiles.

### profiles

`ReadonlyMap`\<`string`, [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)\>

Registered Bundle-owned browser profiles.

## Returns

`string`[]

Unique partition names covering resolved Provider runtimes, each Provider's
isolated partition and all registered/user profiles.

## Remarks

Does not query disk for unknown partitions or clear any data. The caller
must suspend an active partition before a destructive storage operation.
