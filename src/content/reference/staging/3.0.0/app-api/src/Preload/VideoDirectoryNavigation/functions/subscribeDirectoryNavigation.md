---
title: "subscribeDirectoryNavigation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Preload"
description: "Defined in: src/Preload/VideoDirectoryNavigation.ts:4"
displayPath: "Preload/VideoDirectoryNavigation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Preload/VideoDirectoryNavigation/functions/subscribeDirectoryNavigation.md"
symbolKind: "Function"
---
> **subscribeDirectoryNavigation**(`handler`, `platform`, `subscribeNative`): () => `void`

Defined in: [src/Preload/VideoDirectoryNavigation.ts:4](https://github.com/fabyday/kawaikara/blob/8d72d56/Preload/VideoDirectoryNavigation.ts#L4)

Subscribes while the folder browser is mounted, without navigating video.html.

## Parameters

### handler

(`direction`) => `void`

### platform

`string`

### subscribeNative

(`callback`) => () => `void`

## Returns

() => `void`
