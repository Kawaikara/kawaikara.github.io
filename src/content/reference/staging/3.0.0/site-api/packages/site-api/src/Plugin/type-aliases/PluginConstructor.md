---
title: "PluginConstructor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Constructor used by the Plugin loader for each activation; receives only that activation’s scoped PluginContext."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/type-aliases/PluginConstructor.md"
symbolKind: "Type Alias"
---
> **PluginConstructor** = (`context`) => [`AbstractPlugin`](/api/staging/3.0.0/site-api/Plugin/classes/AbstractPlugin/)

Defined in: [packages/site-api/src/Plugin.ts:186](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L186)

Constructor used by the Plugin loader for each activation; receives only that
activation’s scoped PluginContext.

## Parameters

### context

[`PluginContext`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/)

## Returns

[`AbstractPlugin`](/api/staging/3.0.0/site-api/Plugin/classes/AbstractPlugin/)
