---
title: "completeCleanup()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Attempts every cleanup step in order and reports failures after all steps finish."
displayPath: "Main/Functional/App/Cleanup"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/App/Cleanup/functions/completeCleanup.md"
symbolKind: "Function"
---
> **completeCleanup**(`steps`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/App/Cleanup.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/App/Cleanup.ts#L12)

Attempts every cleanup step in order and reports failures after all steps finish.

## Parameters

### steps

readonly () => `void` \| `Promise`\<`void`\>[]

Synchronous or asynchronous teardown operations in dependency order.
Each operation is awaited before the next begins.

## Returns

`Promise`\<`void`\>

A promise fulfilled only when all steps have completed successfully.

## Throws

An AggregateError containing every thrown/rejected error, after remaining
steps have also been attempted.

## Remarks

This helper does not make individual operations idempotent. Owners must
provide their own guards when cleanup can be requested more than once.
