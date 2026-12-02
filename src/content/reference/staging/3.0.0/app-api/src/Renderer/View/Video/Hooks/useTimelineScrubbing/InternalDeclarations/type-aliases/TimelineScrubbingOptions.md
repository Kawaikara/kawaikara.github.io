---
title: "TimelineScrubbingOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Inputs used by useTimelineScrubbing."
displayPath: "Renderer/View/Video/Hooks/useTimelineScrubbing/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Hooks/useTimelineScrubbing/InternalDeclarations/type-aliases/TimelineScrubbingOptions.md"
symbolKind: "Type Alias"
---
> **TimelineScrubbingOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"mpvSeekQueueRef"` \| `"scrubbingRef"` \| `"scrubPointerIdRef"` \| `"scrubTargetRef"` \| `"lastScrubPreviewAtRef"` \| `"setScrubTime"` \| `"timelineRef"` \| `"playerStateRef"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackControls`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackControls/functions/usePlaybackControls/)\>, `"seekTo"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"revealControls"`\>

Defined in: [src/Renderer/View/Video/Hooks/useTimelineScrubbing.ts:7](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Hooks/useTimelineScrubbing.ts#L7)

Inputs used by useTimelineScrubbing.
