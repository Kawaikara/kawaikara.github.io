---
title: "selectDistributionTarget()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Selects an exact native CPU before a universal build, preserving manifest preference order."
displayPath: "Main/Functional/ExternalApps/Distribution/Descriptor"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Descriptor/functions/selectDistributionTarget.md"
symbolKind: "Function"
---
> **selectDistributionTarget**(`descriptor`, `os`, `arch`): [`DistributionTarget`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/) \| `undefined`

Defined in: [src/Main/Functional/ExternalApps/Distribution/Descriptor.ts:205](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Descriptor.ts#L205)

Selects an exact native CPU before a universal build, preserving manifest preference order.

## Parameters

### descriptor

[`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)

### os

`string`

### arch

`string`

## Returns

[`DistributionTarget`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/) \| `undefined`
