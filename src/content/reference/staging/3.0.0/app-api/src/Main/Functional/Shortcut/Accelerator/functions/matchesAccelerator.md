---
title: "matchesAccelerator()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Compares a native keyboard event with an Electron accelerator."
displayPath: "Main/Functional/Shortcut/Accelerator"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Shortcut/Accelerator/functions/matchesAccelerator.md"
symbolKind: "Function"
---
> **matchesAccelerator**(`input`, `accelerator`): `boolean`

Defined in: [src/Main/Functional/Shortcut/Accelerator.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/Accelerator.ts#L14)

Compares a native keyboard event with an Electron accelerator.

## Parameters

### input

`Input`

Event key/code and modifier state; physical letter/digit codes take precedence.

### accelerator

`string`

Plus-delimited key with supported modifier aliases.

## Returns

`boolean`

True only when the key and every modifier match exactly.

## Remarks

CommandOrControl resolves through Platform keyboard policy. This function
does not filter event type, composing input, repetition or editor focus; the dispatcher
applies those policies before or after matching. Unknown modifiers do not match.
