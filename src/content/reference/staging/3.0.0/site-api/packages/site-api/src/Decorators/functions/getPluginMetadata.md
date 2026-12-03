---
title: "getPluginMetadata()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Read the constructor metadata installed by @plugin, or undefined when no marker is found. This lookup does not validate the manifest or activate the Plugin."
displayPath: "Decorators"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Decorators/functions/getPluginMetadata.md"
symbolKind: "Function"
---
> **getPluginMetadata**(`target`): [`PluginMetadata`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginMetadata/) \| `undefined`

Defined in: [packages/site-api/src/Decorators.ts:78](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Decorators.ts#L78)

Read the constructor metadata installed by @plugin, or undefined when no marker
is found. This lookup does not validate the manifest or activate the Plugin.

## Parameters

### target

[`PluginConstructor`](/api/staging/3.0.0/site-api/Plugin/type-aliases/PluginConstructor/)

## Returns

[`PluginMetadata`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginMetadata/) \| `undefined`
