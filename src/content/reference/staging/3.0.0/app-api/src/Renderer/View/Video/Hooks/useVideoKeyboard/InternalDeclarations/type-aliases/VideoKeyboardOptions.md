---
title: "VideoKeyboardOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoKeyboard.ts:19"
displayPath: "Renderer/View/Video/Hooks/useVideoKeyboard/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoKeyboard/InternalDeclarations/type-aliases/VideoKeyboardOptions.md"
symbolKind: "Type Alias"
---
> **VideoKeyboardOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"pictureInPicture"` \| `"hlsPanelOpen"` \| `"sourcePanelOpen"` \| `"source"` \| `"setSourcePanelOpen"` \| `"lastBrowseDirectory"` \| `"setRequestedDirectory"` \| `"volumeRef"` \| `"preferences"` \| `"playerRef"` \| `"fallbackVideoRef"` \| `"backendRef"` \| `"playerStateRef"` \| `"setError"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"closeHlsPanel"` \| `"revealControls"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackControls`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackControls/functions/usePlaybackControls/)\>, `"togglePlayback"` \| `"seekTo"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoVolume`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoVolume/functions/useVideoVolume/)\>, `"updateVolume"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoKeyboard.ts:19](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoKeyboard.ts#L19)

Inputs used by useVideoKeyboard.

## Type Declaration

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.
