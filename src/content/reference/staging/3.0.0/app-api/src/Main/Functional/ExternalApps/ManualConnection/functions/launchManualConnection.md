---
title: "launchManualConnection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Lets the user select a local application and starts it without shell arguments. Selection is native-only: Renderer cannot supply an executable path. Launching does not register the app or grant permissions; its authenticated connection request must still pass the existing adapter and consent checks."
displayPath: "Main/Functional/ExternalApps/ManualConnection"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ManualConnection/functions/launchManualConnection.md"
symbolKind: "Function"
---
> **launchManualConnection**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ManualConnection.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ManualConnection.ts#L16)

Lets the user select a local application and starts it without shell arguments.
Selection is native-only: Renderer cannot supply an executable path. Launching
does not register the app or grant permissions; its authenticated connection
request must still pass the existing adapter and consent checks.

## Returns

`Promise`\<`void`\>

Resolves after cancellation or successful OS process handoff.

## Throws

If the selected file is not a supported executable or launch fails.
