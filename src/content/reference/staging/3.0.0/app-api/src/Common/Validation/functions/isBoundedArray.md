---
title: "isBoundedArray()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Checks array cardinality without inspecting or copying its elements."
displayPath: "Common/Validation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/Validation/functions/isBoundedArray.md"
symbolKind: "Function"
---
> **isBoundedArray**(`value`, `maximumItems`, `minimumItems?`): `value is readonly unknown[]`

Defined in: [src/Common/Validation.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/Validation.ts#L48)

Checks array cardinality without inspecting or copying its elements.

## Parameters

### value

`unknown`

### maximumItems

`number`

### minimumItems?

`number` = `0`

## Returns

`value is readonly unknown[]`
