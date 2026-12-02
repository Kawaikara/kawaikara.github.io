---
title: "createApplicationShortcuts()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Connects feature-owned actions to a generic shortcut dispatcher."
displayPath: "Main/Functional/Shortcut/ApplicationShortcuts"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Shortcut/ApplicationShortcuts/functions/createApplicationShortcuts.md"
symbolKind: "Function"
---
> **createApplicationShortcuts**(`sites`, `viewerRuntime`, `preferences`): [`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)

Defined in: [src/Main/Functional/Shortcut/ApplicationShortcuts.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ApplicationShortcuts.ts#L19)

Connects feature-owned actions to a generic shortcut dispatcher.

## Parameters

### sites

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

Provider catalog, current capabilities and action routing.

### viewerRuntime

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"pip"` \| `"site"` \| `"viewer"` \| `"windows"`\>

Native-window and presentation owners used by viewer shortcuts.

### preferences

[`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/)

Persisted shortcut overrides and feature settings.

## Returns

[`ShortcutManager`](/api/staging/3.0.0/app/Main/Manager/ShortcutManager/classes/ShortcutManager/)

The dispatcher; startup must refresh globals and dispose it during teardown.

## Remarks

Feature state is read at dispatch/refresh time. Binding precedence remains
viewer actions, short-form actions, active Provider actions, then Provider selection.
