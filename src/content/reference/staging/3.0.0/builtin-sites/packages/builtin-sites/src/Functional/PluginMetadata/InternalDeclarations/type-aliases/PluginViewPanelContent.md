---
title: "PluginViewPanelContent"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Functional"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:24"
displayPath: "Functional/PluginMetadata/InternalDeclarations"
section: "builtin-sites"
sourceRef: "8d72d56"
sourcePath: "packages/builtin-sites/src/Functional/PluginMetadata/InternalDeclarations/type-aliases/PluginViewPanelContent.md"
symbolKind: "Type Alias"
---
> **PluginViewPanelContent** = \{ `kind`: `"internal"`; `viewId`: `string`; \} \| \{ `html`: `string`; `kind`: `"html"`; \}

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:24](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L24)

Defines the plugin view panel content type.

## Union Members

### Type Literal

\{ `kind`: `"internal"`; `viewId`: `string`; \}

#### kind

> `readonly` **kind**: `"internal"`

An application-owned Renderer panel. Third-party Bundles cannot add view ids.

#### viewId

> `readonly` **viewId**: `string`

The view ID value.

### Type Literal

\{ `html`: `string`; `kind`: `"html"`; \}

#### html

> `readonly` **html**: `string`

The HTML value.

#### kind

> `readonly` **kind**: `"html"`

A sandboxed document with no Kawaikara IPC or parent-origin access.
