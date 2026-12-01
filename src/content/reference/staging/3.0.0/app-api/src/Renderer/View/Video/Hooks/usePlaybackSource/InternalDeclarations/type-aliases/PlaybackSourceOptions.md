---
title: "PlaybackSourceOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/usePlaybackSource.ts:17"
displayPath: "Renderer/View/Video/Hooks/usePlaybackSource/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/usePlaybackSource/InternalDeclarations/type-aliases/PlaybackSourceOptions.md"
symbolKind: "Type Alias"
---
> **PlaybackSourceOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"backend"` \| `"source"` \| `"openGenerationRef"` \| `"sourceOpeningRef"` \| `"mpvSeekQueueRef"` \| `"scrubbingRef"` \| `"scrubPointerIdRef"` \| `"setScrubTime"` \| `"setHlsSeekRange"` \| `"setFollowingLive"` \| `"setError"` \| `"setLoading"` \| `"playerRef"` \| `"viewVisibleRef"` \| `"fallbackVideoRef"` \| `"hlsRef"` \| `"volume"` \| `"sourceRef"` \| `"labelsRef"` \| `"setSourcePanelOpen"` \| `"revealControlsRef"` \| `"setFallbackReason"` \| `"setBackend"` \| `"sourceRevision"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackState/functions/usePlaybackState/)\>, `"clearMpvStateUiTimer"` \| `"updatePlayerState"` \| `"updatePlaybackStatus"` \| `"clearFailedSource"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/usePlaybackSource.ts:17](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/usePlaybackSource.ts#L17)

Inputs used by usePlaybackSource.

## Type Declaration

### localizationReady

> `readonly` **localizationReady**: `boolean`

The localizationReady value for this section.
