---
title: "defineCapability()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "Define a method-only service contract without registering an implementation."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PluginAPI/functions/defineCapability.md"
symbolKind: "Function"
---
> **defineCapability**\<`T`\>(`id`, `version`): [`CapabilityToken`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

Defined in: [packages/site-api/src/PluginAPI.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L26)

Define a method-only service contract without registering an implementation.

## Type Parameters

### T

`T` *extends* `object`

## Parameters

### id

`string`

### version

`number`

## Returns

[`CapabilityToken`](/api/staging/3.0.0/site-api/PluginAPI/interfaces/CapabilityToken/)\<`T`\>
