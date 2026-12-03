---
title: "readShortFormVideoBannedPublishers()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Return the standard blocked-publisher setting when it is an array; otherwise return an empty array. This does not validate individual array items or copy a stored array."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/readShortFormVideoBannedPublishers.md"
symbolKind: "Function"
---
> **readShortFormVideoBannedPublishers**(`settings`): readonly [`ProviderSettingListItem`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingListItem/)[]

Defined in: [packages/site-api/src/ShortFormVideo.ts:105](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L105)

Return the standard blocked-publisher setting when it is an array; otherwise
return an empty array. This does not validate individual array items or copy a
stored array.

## Parameters

### settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

## Returns

readonly [`ProviderSettingListItem`](/api/staging/3.0.0/site-api/Provider/interfaces/ProviderSettingListItem/)[]
