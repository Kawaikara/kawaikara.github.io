---
title: "createShortFormShortcutBindings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates bindings only for capabilities declared by the current Provider."
displayPath: "Main/Functional/Bundle/Provider/ShortFormShortcuts"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ShortFormShortcuts/functions/createShortFormShortcutBindings.md"
symbolKind: "Function"
---
> **createShortFormShortcutBindings**(`sites`, `preferences`, `globalActive`): [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

Defined in: [src/Main/Functional/Bundle/Provider/ShortFormShortcuts.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ShortFormShortcuts.ts#L32)

Creates bindings only for capabilities declared by the current Provider.

## Parameters

### sites

[`ShortFormProviders`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ShortFormShortcuts/InternalDeclarations/type-aliases/ShortFormProviders/)

Current Provider capabilities and action dispatch.

### preferences

[`ShortFormPreferences`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ShortFormShortcuts/InternalDeclarations/type-aliases/ShortFormPreferences/)

Persisted settings access for auto-advance and publisher filtering.

### globalActive

`boolean`

Whether these currently eligible actions should be OS-global.

## Returns

[`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

Feature-owned handlers; previous/next may repeat, settings changes may not.

## Remarks

Stale bindings do not act after a switch to a different Provider. Publisher
lookup is asynchronous and rechecks the Provider before writing its ban settings.
