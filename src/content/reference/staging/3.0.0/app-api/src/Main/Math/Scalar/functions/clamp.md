---
title: "clamp()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Bounds a numeric value to an inclusive interval without rounding it."
displayPath: "Main/Math/Scalar"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Math/Scalar/functions/clamp.md"
symbolKind: "Function"
---
> **clamp**(`value`, `minimum`, `maximum`): `number`

Defined in: [src/Main/Math/Scalar.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Math/Scalar.ts#L11)

Bounds a numeric value to an inclusive interval without rounding it.

## Parameters

### value

`number`

Number to constrain; infinities resolve to the corresponding bound.

### minimum

`number`

Inclusive lower bound; must be less than or equal to maximum.

### maximum

`number`

Inclusive upper bound.

## Returns

`number`

The bounded value, preserving fractions. NaN inputs propagate as NaN.

## Remarks

Bounds are not reordered or validated. Callers own input validation,
fallback values and any integer rounding required by their feature.
