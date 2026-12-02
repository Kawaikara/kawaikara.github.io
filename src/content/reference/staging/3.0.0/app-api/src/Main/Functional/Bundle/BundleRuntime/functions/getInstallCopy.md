---
title: "getInstallCopy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Returns the install copy."
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/functions/getInstallCopy.md"
symbolKind: "Function"
---
> **getInstallCopy**(`locale`): `object`

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:1125](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/BundleRuntime.ts#L1125)

Returns the install copy.

## Parameters

### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

## Returns

### allowAndInstall

> `readonly` **allowAndInstall**: `string`

Whether the allow and install option is enabled.

### chooseTitle

> `readonly` **chooseTitle**: `string`

The choose title value.

### confirmDetail

> `readonly` **confirmDetail**: `string`

The confirm detail value.

### confirmMessage

> `readonly` **confirmMessage**: `string`

The confirm message value.

### confirmTitle

> `readonly` **confirmTitle**: `string`

The confirm title value.

### deny

> `readonly` **deny**: `string`

The deny value.

### noPermissions

> `readonly` **noPermissions**: `string`

The no permissions value.

### permissionsHeading

> `readonly` **permissionsHeading**: `string`

The permissions heading value.
