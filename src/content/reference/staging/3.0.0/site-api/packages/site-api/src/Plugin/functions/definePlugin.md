---
title: "definePlugin()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Create a frozen Plugin definition for programmatic Bundle composition. Copies the manifest and providerIds array; does not construct or activate the Plugin or perform full manifest validation."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/functions/definePlugin.md"
symbolKind: "Function"
---
> **definePlugin**(`definition`): [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)

Defined in: [packages/site-api/src/Plugin.ts:349](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L349)

Create a frozen Plugin definition for programmatic Bundle composition. Copies
the manifest and providerIds array; does not construct or activate the Plugin or
perform full manifest validation.

## Parameters

### definition

[`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)

## Returns

[`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)
