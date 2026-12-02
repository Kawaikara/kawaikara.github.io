---
title: "resolvePreferenceLogLevel()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Maps the hierarchical preference onto electron-log's transport threshold."
displayPath: "Main/Functional/Logging/Logging"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/Logging/functions/resolvePreferenceLogLevel.md"
symbolKind: "Function"
---
> **resolvePreferenceLogLevel**(`value`): `false` \| `"info"` \| `"error"` \| `"warn"` \| `"verbose"` \| `"debug"` \| `"silly"`

Defined in: [src/Main/Functional/Logging/Logging.ts:109](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/Logging.ts#L109)

Maps the hierarchical preference onto electron-log's transport threshold.

## Parameters

### value

[`LogLevelPreference`](/api/staging/3.0.0/app/Common/IPC/type-aliases/LogLevelPreference/)

## Returns

`false` \| `"info"` \| `"error"` \| `"warn"` \| `"verbose"` \| `"debug"` \| `"silly"`
