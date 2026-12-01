---
title: "isBoundedArray()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defined in: src/Common/Validation.ts:48"
displayPath: "Common/Validation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Common/Validation/functions/isBoundedArray.md"
symbolKind: "Function"
---
> **isBoundedArray**(`value`, `maximumItems`, `minimumItems?`): `value is readonly unknown[]`

Defined in: [src/Common/Validation.ts:48](https://github.com/fabyday/kawaikara/blob/8d72d56/Common/Validation.ts#L48)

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
