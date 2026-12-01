---
title: "VideoVolumeOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoVolume.ts:7"
displayPath: "Renderer/View/Video/Hooks/useVideoVolume/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoVolume/InternalDeclarations/type-aliases/VideoVolumeOptions.md"
symbolKind: "Type Alias"
---
> **VideoVolumeOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"volumePersistTimerRef"` \| `"pendingVolumePersistRef"` \| `"volumeRef"` \| `"setVolume"` \| `"fallbackVideoRef"` \| `"playerRef"` \| `"setError"` \| `"preferences"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoVolume.ts:7](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoVolume.ts#L7)

Inputs used by useVideoVolume.

## Type Declaration

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.
