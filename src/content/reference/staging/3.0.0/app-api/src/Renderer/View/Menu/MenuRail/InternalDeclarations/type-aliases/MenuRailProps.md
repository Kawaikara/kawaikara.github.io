---
title: "MenuRailProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/MenuRail.tsx:23"
displayPath: "Renderer/View/Menu/MenuRail/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/MenuRail/InternalDeclarations/type-aliases/MenuRailProps.md"
symbolKind: "Type Alias"
---
> **MenuRailProps** = `Pick`\<`ReturnType`\<*typeof* [`useMenuState`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuState/functions/useMenuState/)\>, `"pipMode"` \| `"pipFailureKey"` \| `"pipLoading"` \| `"preferences"` \| `"error"` \| `"shortcutTargetCategory"` \| `"kawaiShortcutPage"` \| `"categoryElements"` \| `"selectedId"`\> & `Pick`\<`ReturnType`\<*typeof* [`useMenuWindowActions`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuWindowActions/functions/useMenuWindowActions/)\>, `"togglePictureInPicture"` \| `"toggleAlwaysOnTop"` \| `"closeOverlay"` \| `"openSite"`\> & `Pick`\<`ReturnType`\<*typeof* [`useOverlayNavigation`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useOverlayNavigation/functions/useOverlayNavigation/)\>, `"setOverlayView"`\> & `object`

Defined in: [src/Renderer/View/Menu/MenuRail.tsx:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/MenuRail.tsx#L23)

Inputs for the MenuRail section.

## Type Declaration

### groups

> `readonly` **groups**: [`SiteMenuGroup`](/api/staging/3.0.0/app/Renderer/Domain/MenuOrder/type-aliases/SiteMenuGroup/)[]

The groups value for this section.

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value for this section.

### moveKawaiShortcutPage

> `readonly` **moveKawaiShortcutPage**: (`direction`) => `void`

Moves the active Kawai Shortcut selection page.

#### Parameters

##### direction

`-1` \| `1`

#### Returns

`void`

### selectedSite

> `readonly` **selectedSite**: [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/) \| `undefined`

The selectedSite value for this section.
