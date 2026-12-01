---
title: "MenuShortcutsOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useMenuShortcuts.ts:24"
displayPath: "Renderer/View/Menu/Hooks/useMenuShortcuts/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useMenuShortcuts/InternalDeclarations/type-aliases/MenuShortcutsOptions.md"
symbolKind: "Type Alias"
---
> **MenuShortcutsOptions** = `Pick`\<`ReturnType`\<*typeof* [`useMenuState`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuState/functions/useMenuState/)\>, `"menuVisible"` \| `"view"` \| `"preferences"` \| `"shortcutTargetCategory"` \| `"kawaiShortcutPage"` \| `"categoryElements"` \| `"reduceMotion"` \| `"setShortcutTargetCategory"` \| `"setKawaiShortcutPage"` \| `"shortcutHighlightTimer"` \| `"kawaiShortcutActiveRef"` \| `"addressInputRef"`\> & `object`

Defined in: [src/Renderer/View/Menu/Hooks/useMenuShortcuts.ts:24](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useMenuShortcuts.ts#L24)

Inputs used by useMenuShortcuts.

## Type Declaration

### groups

> `readonly` **groups**: [`SiteMenuGroup`](/api/staging/3.0.0/app/Renderer/Domain/MenuOrder/type-aliases/SiteMenuGroup/)[]

The groups value for this section.

### openSite

> `readonly` **openSite**: (`id`) => `void` \| `Promise`\<`void`\>

Opens the selected site.

#### Parameters

##### id

`string`

#### Returns

`void` \| `Promise`\<`void`\>
