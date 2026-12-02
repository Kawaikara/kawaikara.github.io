---
title: "lerp()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Linearly interpolates or extrapolates between two numbers."
displayPath: "Main/Math/Scalar"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Math/Scalar/functions/lerp.md"
symbolKind: "Function"
---
> **lerp**(`start`, `end`, `progress`): `number`

Defined in: [src/Main/Math/Scalar.ts:24](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Math/Scalar.ts#L24)

Linearly interpolates or extrapolates between two numbers.

## Parameters

### start

`number`

Value at progress 0.

### end

`number`

Value at progress 1.

### progress

`number`

Interpolation factor; values outside [0, 1] extrapolate.

## Returns

`number`

The unrounded result of start + (end - start) * progress.

## Remarks

This function does not clamp progress or sanitize non-finite values.
