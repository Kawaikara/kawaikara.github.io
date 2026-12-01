---
title: "PlaybackControlsOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/usePlaybackControls.ts:14"
displayPath: "Renderer/View/Video/Hooks/usePlaybackControls/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/usePlaybackControls/InternalDeclarations/type-aliases/PlaybackControlsOptions.md"
symbolKind: "Type Alias"
---
> **PlaybackControlsOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"mpvSeekQueueRef"` \| `"viewVisibleRef"` \| `"labelsRef"` \| `"playerRef"` \| `"setError"` \| `"playerStateRef"` \| `"sourceRef"` \| `"sourceOpeningRef"` \| `"backendRef"` \| `"fallbackVideoRef"` \| `"replayInFlightRef"` \| `"setLoading"` \| `"hlsRef"` \| `"setFollowingLive"` \| `"setSourceRevision"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackState/functions/usePlaybackState/)\>, `"updatePlaybackStatus"` \| `"updatePlayerState"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"revealControls"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/usePlaybackControls.ts:14](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/usePlaybackControls.ts#L14)

Inputs used by usePlaybackControls.

## Type Declaration

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.
