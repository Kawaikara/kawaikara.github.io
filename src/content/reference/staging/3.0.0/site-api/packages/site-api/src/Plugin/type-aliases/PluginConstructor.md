---
title: "PluginConstructor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Constructor used by the Plugin loader for each activation; receives only that activation’s scoped PluginContext."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/PluginConstructor.md"
symbolKind: "Type Alias"
---
> **PluginConstructor** = (`context`) => [`AbstractPlugin`](/api/staging/3.0.0/site-api/Plugin/classes/AbstractPlugin/)

Defined in: [packages/site-api/src/Plugin.ts:188](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L188)

Constructor used by the Plugin loader for each activation; receives only that
activation’s scoped PluginContext.

## Parameters

### context

[`PluginContext`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/)

## Returns

[`AbstractPlugin`](/api/staging/3.0.0/site-api/Plugin/classes/AbstractPlugin/)
