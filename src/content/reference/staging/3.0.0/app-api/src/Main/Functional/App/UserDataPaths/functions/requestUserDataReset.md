---
title: "requestUserDataReset()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defers deletion until the next process starts, before Chromium, logging, or PreferenceManager opens files beneath the data roots."
displayPath: "Main/Functional/App/UserDataPaths"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/App/UserDataPaths/functions/requestUserDataReset.md"
symbolKind: "Function"
---
> **requestUserDataReset**(`mode`): `void`

Defined in: [src/Main/Functional/App/UserDataPaths.ts:173](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/App/UserDataPaths.ts#L173)

Defers deletion until the next process starts, before Chromium, logging, or
PreferenceManager opens files beneath the data roots.

## Parameters

### mode

[`UserDataResetMode`](/api/staging/3.0.0/app/Main/Functional/App/UserDataPaths/type-aliases/UserDataResetMode/)

## Returns

`void`
