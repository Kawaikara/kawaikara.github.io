---
title: "validateWebExtensionBrowserResult()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Browser responses have no general command or code execution channel."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/functions/validateWebExtensionBrowserResult.md"
symbolKind: "Function"
---
> **validateWebExtensionBrowserResult**(`value`, `clipboardAllowed`): `asserts value is { clipboard?: string; ok: true }`

Defined in: [packages/site-api/src/WebExtension.ts:534](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L534)

Browser responses have no general command or code execution channel.

## Parameters

### value

`unknown`

### clipboardAllowed

`boolean`

## Returns

`asserts value is { clipboard?: string; ok: true }`
