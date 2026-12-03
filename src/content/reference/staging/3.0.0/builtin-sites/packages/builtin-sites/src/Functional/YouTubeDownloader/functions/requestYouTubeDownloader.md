---
title: "requestYouTubeDownloader()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Functional"
description: "Requests the companion-owned open function through a resource-scoped host facade."
displayPath: "Functional/YouTubeDownloader"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "packages/builtin-sites/src/Functional/YouTubeDownloader/functions/requestYouTubeDownloader.md"
symbolKind: "Function"
---
> **requestYouTubeDownloader**(`context`, `appId`): `Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDownloadResult/)\>

Defined in: [packages/builtin-sites/src/Functional/YouTubeDownloader.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Functional/YouTubeDownloader.ts#L13)

Requests the companion-owned open function through a resource-scoped host facade.

## Parameters

### context

[`ProviderDownloadContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDownloadContext/)

Desktop-supplied discovery and request facade.

### appId

`string`

Application explicitly chosen by the calling Provider.

## Returns

`Promise`\<[`ProviderDownloadResult`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderDownloadResult/)\>

Selected app identity and negotiation/handoff outcome, without navigating a viewer.

## Throws

Propagates transport failures so callers do not incorrectly show installation UI.
