---
title: "createProviderShortcutBindings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Maps Provider metadata to selection and active-Provider action handlers."
displayPath: "Main/Functional/Bundle/Provider/ProviderShortcuts"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderShortcuts/functions/createProviderShortcutBindings.md"
symbolKind: "Function"
---
> **createProviderShortcutBindings**(`sites`, `hideOverlay`): [`ProviderShortcutBindings`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderShortcuts/interfaces/ProviderShortcutBindings/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts#L20)

Maps Provider metadata to selection and active-Provider action handlers.

## Parameters

### sites

`Pick`\<[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/), `"listMenuItems"` \| `"isCurrentSite"` \| `"load"` \| `"handleAction"`\>

Current menu catalog, activation and permission-aware action dispatch.

### hideOverlay

() => `void`

Hides the viewer menu before selecting a Provider.

## Returns

[`ProviderShortcutBindings`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderShortcuts/interfaces/ProviderShortcutBindings/)

Grouped bindings without global registration; the dispatcher owns key matching.

## Remarks

Actions recheck active identity before dispatch. No Provider ID or site-specific
action is hard-coded here, so third-party descriptors follow the same path.
