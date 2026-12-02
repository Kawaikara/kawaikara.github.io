---
title: "createViewerShortcutBindings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates viewer action handlers with shared debounce and PiP concurrency guards."
displayPath: "Main/Functional/Viewer/ViewerShortcuts"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerShortcuts/functions/createViewerShortcutBindings.md"
symbolKind: "Function"
---
> **createViewerShortcutBindings**(`viewerRuntime`, `preferences`): () => [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

Defined in: [src/Main/Functional/Viewer/ViewerShortcuts.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerShortcuts.ts#L14)

Creates viewer action handlers with shared debounce and PiP concurrency guards.

## Parameters

### viewerRuntime

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"pip"` \| `"site"` \| `"viewer"` \| `"windows"`\>

Presentation, native-window, navigation and PiP capabilities.

### preferences

`Pick`\<[`PreferenceManager`](/api/staging/3.0.0/app/Main/Manager/PreferenceManager/classes/PreferenceManager/), `"get"` \| `"update"`\>

Preference reader/writer used by always-on-top toggling.

## Returns

A source of current bindings; create it once per application runtime.

() => [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]

## Remarks

PiP eligibility is read when bindings are requested. Debounce and pending
transition state belong to these actions, independent of local/global dispatch.
