---
title: "MenuWindowActionsOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useMenuWindowActions.ts:6"
displayPath: "Renderer/View/Menu/Hooks/useMenuWindowActions/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useMenuWindowActions/InternalDeclarations/type-aliases/MenuWindowActionsOptions.md"
symbolKind: "Type Alias"
---
> **MenuWindowActionsOptions** = `Pick`\<`ReturnType`\<*typeof* [`useMenuState`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuState/functions/useMenuState/)\>, `"selectedId"` \| `"setSelectedId"` \| `"setError"` \| `"setNavigationState"` \| `"closeTimer"` \| `"setMenuVisible"` \| `"setView"` \| `"reduceMotion"` \| `"view"` \| `"setPipLoading"` \| `"setPipMode"` \| `"setPipFailureKey"` \| `"preferences"` \| `"setPreferences"`\> & `object`

Defined in: [src/Renderer/View/Menu/Hooks/useMenuWindowActions.ts:6](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useMenuWindowActions.ts#L6)

Inputs used by useMenuWindowActions.

## Type Declaration

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value for this section.
