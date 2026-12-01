---
title: "useTimelineScrubbing()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useTimelineScrubbing.ts:22"
displayPath: "Renderer/View/Video/Hooks/useTimelineScrubbing"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useTimelineScrubbing/functions/useTimelineScrubbing.md"
symbolKind: "Function"
---
> **useTimelineScrubbing**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Video/Hooks/useTimelineScrubbing.ts:22](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useTimelineScrubbing.ts#L22)

Coordinates timeline scrubbing behavior for this View.

## Parameters

### \_\_namedParameters

[`TimelineScrubbingOptions`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useTimelineScrubbing/InternalDeclarations/type-aliases/TimelineScrubbingOptions/)

## Returns

`object`

### cancelTimelineScrub

> **cancelTimelineScrub**: (`pointerId?`) => `void`

#### Parameters

##### pointerId?

`number`

#### Returns

`void`

### finishTimelineScrub

> **finishTimelineScrub**: (`pointerId?`) => `void`

#### Parameters

##### pointerId?

`number`

#### Returns

`void`
