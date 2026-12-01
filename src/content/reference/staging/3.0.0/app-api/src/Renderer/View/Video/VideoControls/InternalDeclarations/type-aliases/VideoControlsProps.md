---
title: "VideoControlsProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/VideoControls.tsx:17"
displayPath: "Renderer/View/Video/VideoControls/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/VideoControls/InternalDeclarations/type-aliases/VideoControlsProps.md"
symbolKind: "Type Alias"
---
> **VideoControlsProps** = `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"hideTitle"` \| `"revealControls"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePlaybackControls`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/usePlaybackControls/functions/usePlaybackControls/)\>, `"togglePlayback"` \| `"goToLiveEdge"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"timelineRef"` \| `"followingLive"` \| `"setFollowingLive"` \| `"scrubbingRef"` \| `"scrubPointerIdRef"` \| `"scrubTargetRef"` \| `"lastScrubPreviewAtRef"` \| `"setScrubTime"` \| `"playerState"` \| `"volume"`\> & `Pick`\<`ReturnType`\<*typeof* [`useTimelineScrubbing`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useTimelineScrubbing/functions/useTimelineScrubbing/)\>, `"finishTimelineScrub"` \| `"cancelTimelineScrub"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoVolume`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoVolume/functions/useVideoVolume/)\>, `"flushVolumePersistence"` \| `"updateVolume"`\> & `object`

Defined in: [src/Renderer/View/Video/VideoControls.tsx:17](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/VideoControls.tsx#L17)

Inputs for the VideoControls section.

## Type Declaration

### behindLiveEdge

> `readonly` **behindLiveEdge**: `boolean`

The behindLiveEdge value for this section.

### displayedTime

> `readonly` **displayedTime**: `number`

The displayedTime value for this section.

### hasTimeline

> `readonly` **hasTimeline**: `boolean`

The hasTimeline value for this section.

### isHls

> `readonly` **isHls**: `boolean`

The isHls value for this section.

### isPlaying

> `readonly` **isPlaying**: `boolean`

The isPlaying value for this section.

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.

### previewTimelineScrub

> `readonly` **previewTimelineScrub**: (`seconds`) => `void`

The previewTimelineScrub value for this section.

#### Parameters

##### seconds

`number`

#### Returns

`void`

### timelineProgress

> `readonly` **timelineProgress**: `number`

The timelineProgress value for this section.

### timelineRange

> `readonly` **timelineRange**: [`VideoSeekRange`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/VideoSeekRange/) \| `undefined`

The timelineRange value for this section.
