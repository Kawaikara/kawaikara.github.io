---
title: "useVideoState()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoState.ts:20"
displayPath: "Renderer/View/Video/Hooks/useVideoState"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState.md"
symbolKind: "Function"
---
> **useVideoState**(): `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoState.ts:20](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoState.ts#L20)

Coordinates video state behavior for this View.

## Returns

### backend

> **backend**: [`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)

### backendRef

> **backendRef**: `RefObject`\<[`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)\>

### controlsHideTimerRef

> **controlsHideTimerRef**: `RefObject`\<`number` \| `undefined`\>

### controlsVisible

> **controlsVisible**: `boolean`

### electronGpuAccelerationEnabled

> **electronGpuAccelerationEnabled**: `boolean`

### error

> **error**: `string` \| `undefined`

### fallbackFrameSamplesRef

> **fallbackFrameSamplesRef**: `RefObject`\<`number`[]\>

### fallbackReason

> **fallbackReason**: [`FallbackReason`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/FallbackReason/) \| `undefined`

### fallbackVideoRef

> **fallbackVideoRef**: `RefObject`\<`HTMLVideoElement` \| `null`\>

### followingLive

> **followingLive**: `boolean`

### fullScreen

> **fullScreen**: `boolean`

### hardwareAccelerationDisabled

> **hardwareAccelerationDisabled**: `boolean`

### hlsPanelOpen

> **hlsPanelOpen**: `boolean`

### hlsRef

> **hlsRef**: `RefObject`\<`Hls` \| `null`\>

### hlsSeekRange

> **hlsSeekRange**: [`VideoSeekRange`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/VideoSeekRange/) \| `undefined`

### hlsUrl

> **hlsUrl**: `string`

### initialRequestResolved

> **initialRequestResolved**: `boolean`

### labelsRef

> **labelsRef**: `RefObject`\<[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/) \| `undefined`\>

### lastBrowseDirectory

> **lastBrowseDirectory**: `string` \| `undefined`

### lastScrubPreviewAtRef

> **lastScrubPreviewAtRef**: `RefObject`\<`number`\>

### loading

> **loading**: `boolean`

### localization

> **localization**: [`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/) \| `undefined`

### mpvRenderMode

> **mpvRenderMode**: `"shared-texture"` \| `"webgl"` \| `"canvas2d"`

### mpvSeekQueueRef

> **mpvSeekQueueRef**: `RefObject`\<[`MpvSeekQueue`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/classes/MpvSeekQueue/) \| `undefined`\>

Completion-aware native seek scheduling.

### mpvStateUiTimerRef

> **mpvStateUiTimerRef**: `RefObject`\<`number` \| `undefined`\>

### openGenerationRef

> **openGenerationRef**: `RefObject`\<`number`\>

### pendingMpvStateRef

> **pendingMpvStateRef**: `RefObject`\<`MpvVideoState` \| `undefined`\>

### pendingVolumePersistRef

> **pendingVolumePersistRef**: `RefObject`\<`number` \| `undefined`\>

### pictureInPicture

> **pictureInPicture**: `boolean`

### pictureInPicturePointerInside

> **pictureInPicturePointerInside**: `boolean`

### playerHostRef

> **playerHostRef**: `RefObject`\<`HTMLDivElement` \| `null`\>

### playerRef

> **playerRef**: `RefObject`\<`MpvVideoElement` \| `null`\>

### playerState

> **playerState**: `MpvVideoState`

### playerStateRef

> **playerStateRef**: `RefObject`\<`MpvVideoState`\>

### preferences

> **preferences**: [`VideoPreferences`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/VideoPreferences/)

### rendererLogSignatureRef

> **rendererLogSignatureRef**: `RefObject`\<`string`\>

### replayInFlightRef

> **replayInFlightRef**: `RefObject`\<`boolean`\>

### requestedDirectory

> **requestedDirectory**: `string` \| `undefined`

### revealControlsRef

> **revealControlsRef**: `RefObject`\<() => `void`\>

### scrubbingRef

> **scrubbingRef**: `RefObject`\<`boolean`\>

### scrubPointerIdRef

> **scrubPointerIdRef**: `RefObject`\<`number` \| `undefined`\>

### scrubTargetRef

> **scrubTargetRef**: `RefObject`\<`number`\>

### scrubTime

> **scrubTime**: `number` \| `undefined`

### setBackend

> **setBackend**: `Dispatch`\<`SetStateAction`\<[`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)\>\>

### setControlsVisible

> **setControlsVisible**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setElectronGpuAccelerationEnabled

> **setElectronGpuAccelerationEnabled**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setError

> **setError**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setFallbackReason

> **setFallbackReason**: `Dispatch`\<`SetStateAction`\<[`FallbackReason`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/FallbackReason/) \| `undefined`\>\>

### setFollowingLive

> **setFollowingLive**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setFullScreen

> **setFullScreen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setHardwareAccelerationDisabled

> **setHardwareAccelerationDisabled**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setHlsPanelOpen

> **setHlsPanelOpen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setHlsSeekRange

> **setHlsSeekRange**: `Dispatch`\<`SetStateAction`\<[`VideoSeekRange`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/VideoSeekRange/) \| `undefined`\>\>

### setHlsUrl

> **setHlsUrl**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setInitialRequestResolved

> **setInitialRequestResolved**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setLastBrowseDirectory

> **setLastBrowseDirectory**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setLoading

> **setLoading**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setLocalization

> **setLocalization**: `Dispatch`\<`SetStateAction`\<[`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/) \| `undefined`\>\>

### setMpvRenderMode

> **setMpvRenderMode**: `Dispatch`\<`SetStateAction`\<`"shared-texture"` \| `"webgl"` \| `"canvas2d"`\>\>

### setPictureInPicture

> **setPictureInPicture**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setPictureInPicturePointerInside

> **setPictureInPicturePointerInside**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setPlayerState

> **setPlayerState**: `Dispatch`\<`SetStateAction`\<`MpvVideoState`\>\>

### setPreferences

> **setPreferences**: `Dispatch`\<`SetStateAction`\<[`VideoPreferences`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/VideoPreferences/)\>\>

### setRequestedDirectory

> **setRequestedDirectory**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setScrubTime

> **setScrubTime**: `Dispatch`\<`SetStateAction`\<`number` \| `undefined`\>\>

### setSource

> **setSource**: `Dispatch`\<`SetStateAction`\<[`PlayerSource`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlayerSource/) \| `undefined`\>\>

### setSourcePanelOpen

> **setSourcePanelOpen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setSourceRevision

> **setSourceRevision**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setTitleVisible

> **setTitleVisible**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setVolume

> **setVolume**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### source

> **source**: [`PlayerSource`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlayerSource/) \| `undefined`

### sourceOpeningRef

> **sourceOpeningRef**: `RefObject`\<`boolean`\>

### sourcePanelOpen

> **sourcePanelOpen**: `boolean`

### sourceRef

> **sourceRef**: `RefObject`\<[`PlayerSource`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlayerSource/) \| `undefined`\>

### sourceRevision

> **sourceRevision**: `number`

### timelineRef

> **timelineRef**: `RefObject`\<`HTMLInputElement` \| `null`\>

### titleHideTimerRef

> **titleHideTimerRef**: `RefObject`\<`number` \| `undefined`\>

### titleVisible

> **titleVisible**: `boolean`

### viewVisibleRef

> **viewVisibleRef**: `RefObject`\<`boolean`\>

### volume

> **volume**: `number`

### volumePersistTimerRef

> **volumePersistTimerRef**: `RefObject`\<`number` \| `undefined`\>

### volumeRef

> **volumeRef**: `RefObject`\<`number`\>
