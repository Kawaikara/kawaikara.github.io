---
title: "getBundleActionCopy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Returns the bundle action copy."
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/functions/getBundleActionCopy.md"
symbolKind: "Function"
---
> **getBundleActionCopy**(`locale`): `object`

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:1147](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/BundleRuntime.ts#L1147)

Returns the bundle action copy.

## Parameters

### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

## Returns

### cancel

> `readonly` **cancel**: `string`

Whether the cancel option is enabled.

### remove

> `readonly` **remove**: `string`

The remove value.

### removeMessage

> `readonly` **removeMessage**: `string`

The remove message value.

### removeTitle

> `readonly` **removeTitle**: `string`

The remove title value.

### restartDetail

> `readonly` **restartDetail**: `string`

The restart detail value.

### update

> `readonly` **update**: `string`

The update value.

### updateMessage

> `readonly` **updateMessage**: `string`

The update message value.

### updateTitle

> `readonly` **updateTitle**: `string`

The update title value.
