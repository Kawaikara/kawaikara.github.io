---
title: "toggleNetflixPlayback()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Toggles the current Netflix media element without activating the focused seek/return button. Executed in the page world: all dependencies must stay inside this function. Resolve the player anew on every action because PiP and navigation can replace it."
displayPath: "Providers/Netflix/Inject/Playback"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Providers/Netflix/Inject/Playback/functions/toggleNetflixPlayback.md"
symbolKind: "Function"
---
> **toggleNetflixPlayback**(): `Promise`\<`boolean`\>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Inject/Playback.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Netflix/Inject/Playback.ts#L5)

Toggles the current Netflix media element without activating the focused seek/return button.
Executed in the page world: all dependencies must stay inside this function.
Resolve the player anew on every action because PiP and navigation can replace it.

## Returns

`Promise`\<`boolean`\>
