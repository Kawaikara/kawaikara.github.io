---
title: "ChromiumPlaybackOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Inputs used by useChromiumPlayback."
displayPath: "Renderer/View/Video/Hooks/useChromiumPlayback/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Hooks/useChromiumPlayback/InternalDeclarations/type-aliases/ChromiumPlaybackOptions.md"
symbolKind: "Type Alias"
---
> **ChromiumPlaybackOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"fallbackVideoRef"` \| `"backend"` \| `"sourceRef"` \| `"hlsRef"` \| `"setHlsSeekRange"` \| `"setLoading"` \| `"revealControlsRef"` \| `"setSourcePanelOpen"` \| `"labelsRef"` \| `"setError"` \| `"fallbackFrameSamplesRef"` \| `"source"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackState/functions/usePlaybackState/)\>, `"updatePlayerState"` \| `"clearFailedSource"`\>

Defined in: [src/Renderer/View/Video/Hooks/useChromiumPlayback.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Hooks/useChromiumPlayback.ts#L8)

Inputs used by useChromiumPlayback.
