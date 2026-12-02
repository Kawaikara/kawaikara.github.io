---
title: "distributionAction()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Only OS-owned installer opening is supported; archives/packages otherwise remain manual downloads."
displayPath: "Main/Functional/ExternalApps/Distribution/Descriptor"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Descriptor/functions/distributionAction.md"
symbolKind: "Function"
---
> **distributionAction**(`descriptor`, `target`): `"install"` \| `"download"` \| `"guide"` \| `"unsupported"`

Defined in: [src/Main/Functional/ExternalApps/Distribution/Descriptor.ts:220](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Descriptor.ts#L220)

Only OS-owned installer opening is supported; archives/packages otherwise remain manual downloads.

## Parameters

### descriptor

[`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)

### target

[`DistributionTarget`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionTarget/) \| `undefined`

## Returns

`"install"` \| `"download"` \| `"guide"` \| `"unsupported"`
