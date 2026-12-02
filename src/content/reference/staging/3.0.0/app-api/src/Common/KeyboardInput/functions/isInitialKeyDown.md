---
title: "isInitialKeyDown()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Recognizes a single physical key press, excluding repeats and IME composition."
displayPath: "Common/KeyboardInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/KeyboardInput/functions/isInitialKeyDown.md"
symbolKind: "Function"
---
> **isInitialKeyDown**(`input`): `boolean`

Defined in: [src/Common/KeyboardInput.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/KeyboardInput.ts#L50)

Recognizes a single physical key press, excluding repeats and IME composition.

## Parameters

### input

#### isAutoRepeat?

`boolean`

Held-key repetitions must not restart one-shot actions.

#### isComposing?

`boolean`

IME-owned events remain with the text editor.

#### type

`string`

Native event phase; only keyDown begins an action.

## Returns

`boolean`
