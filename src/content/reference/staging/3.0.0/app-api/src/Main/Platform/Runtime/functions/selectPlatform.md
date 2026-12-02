---
title: "selectPlatform()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Select an implementation without exposing OS dispatch to application callers."
displayPath: "Main/Platform/Runtime"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/Runtime/functions/selectPlatform.md"
symbolKind: "Function"
---
> **selectPlatform**\<`T`\>(`implementations`): `T`

Defined in: [src/Main/Platform/Runtime.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Runtime.ts#L10)

Select an implementation without exposing OS dispatch to application callers.

## Type Parameters

### T

`T`

## Parameters

### implementations

`Record`\<[`SupportedPlatform`](/api/staging/3.0.0/app/Main/Platform/Runtime/type-aliases/SupportedPlatform/), `T`\>

## Returns

`T`
