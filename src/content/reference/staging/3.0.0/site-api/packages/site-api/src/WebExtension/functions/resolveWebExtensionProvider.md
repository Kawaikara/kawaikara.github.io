---
title: "resolveWebExtensionProvider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Matches the most specific declared domain; ties use stable Provider identity."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/functions/resolveWebExtensionProvider.md"
symbolKind: "Function"
---
> **resolveWebExtensionProvider**(`providers`, `value`): [`WebExtensionProvider`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionProvider/) \| `undefined`

Defined in: [packages/site-api/src/WebExtension.ts:475](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L475)

Matches the most specific declared domain; ties use stable Provider identity.

## Parameters

### providers

readonly [`WebExtensionProvider`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionProvider/)[]

### value

`string`

## Returns

[`WebExtensionProvider`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionProvider/) \| `undefined`
