---
title: "MpvRendererOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useMpvRenderer.ts:19"
displayPath: "Renderer/View/Video/Hooks/useMpvRenderer/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useMpvRenderer/InternalDeclarations/type-aliases/MpvRendererOptions.md"
symbolKind: "Type Alias"
---
> **MpvRendererOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"setHardwareAccelerationDisabled"` \| `"setElectronGpuAccelerationEnabled"` \| `"setMpvRenderMode"` \| `"setBackend"` \| `"setFallbackReason"` \| `"backend"` \| `"playerHostRef"` \| `"setLoading"` \| `"setError"` \| `"mpvRenderMode"` \| `"volume"` \| `"sourceOpeningRef"` \| `"playerStateRef"` \| `"sourceRef"` \| `"rendererLogSignatureRef"` \| `"pendingMpvStateRef"` \| `"mpvStateUiTimerRef"` \| `"revealControlsRef"` \| `"labelsRef"` \| `"playerRef"` \| `"openGenerationRef"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackState/functions/usePlaybackState/)\>, `"clearMpvStateUiTimer"` \| `"updatePlayerState"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/useMpvRenderer.ts:19](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useMpvRenderer.ts#L19)

Inputs used by useMpvRenderer.

## Type Declaration

### localizationReady

> `readonly` **localizationReady**: `boolean`

The localizationReady value for this section.
