---
title: "createBundleBrowserProfiles()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validates Bundle-local browser profiles and qualifies their runtime identifiers."
displayPath: "Main/Functional/Bundle/Provider/ProviderBrowserProfiles"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles/functions/createBundleBrowserProfiles.md"
symbolKind: "Function"
---
> **createBundleBrowserProfiles**(`bundle`): [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)[]

Defined in: [src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderBrowserProfiles.ts#L25)

Validates Bundle-local browser profiles and qualifies their runtime identifiers.

## Parameters

### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

Loaded Bundle whose optional browserProfiles declarations are enumerated.

## Returns

[`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)[]

Profile descriptions using Bundle-qualified IDs, trimmed names and persistent
storage by default. An absent declaration produces an empty array.

## Throws

When a local ID is malformed or duplicated, or a display name is empty or too long.

## Remarks

Cross-Bundle collisions are checked by registration staging. No browser
Session or on-disk partition is created by this function.
