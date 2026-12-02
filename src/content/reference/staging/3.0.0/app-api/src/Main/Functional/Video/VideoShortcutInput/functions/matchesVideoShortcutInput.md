---
title: "matchesVideoShortcutInput()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Determines whether internal Video should receive a configured playback/timeline key."
displayPath: "Main/Functional/Video/VideoShortcutInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Video/VideoShortcutInput/functions/matchesVideoShortcutInput.md"
symbolKind: "Function"
---
> **matchesVideoShortcutInput**(`input`, `overrides`): `boolean`

Defined in: [src/Main/Functional/Video/VideoShortcutInput.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Video/VideoShortcutInput.ts#L13)

Determines whether internal Video should receive a configured playback/timeline key.

## Parameters

### input

`Input`

Native event before generic application shortcut matching.

### overrides

`Readonly`\<`Record`\<`string`, `string`\>\>

Saved shortcut accelerators; empty overrides disable the corresponding key.

## Returns

`boolean`

True for a configured Video key, also allowing Control/Alt precision variants.

## Remarks

This only identifies renderer-owned input. It neither executes a Video action
nor consumes the DOM event; application input routing must delegate matching keys.
