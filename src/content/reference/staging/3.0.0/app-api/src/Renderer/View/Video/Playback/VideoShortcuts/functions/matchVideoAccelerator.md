---
title: "matchVideoAccelerator()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Performs the match video accelerator operation."
displayPath: "Renderer/View/Video/Playback/VideoShortcuts"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Playback/VideoShortcuts/functions/matchVideoAccelerator.md"
symbolKind: "Function"
---
> **matchVideoAccelerator**(`event`, `accelerator`, `allowPrecisionModifiers`): `object`

Defined in: [src/Renderer/View/Video/Playback/VideoShortcuts.ts:55](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Playback/VideoShortcuts.ts#L55)

Performs the match video accelerator operation.

## Parameters

### event

`KeyboardEvent`

### accelerator

`string`

### allowPrecisionModifiers

`boolean`

## Returns

### matched

> `readonly` **matched**: `boolean`

Whether the matched option is enabled.

### precision

> `readonly` **precision**: `number`

The precision value.
