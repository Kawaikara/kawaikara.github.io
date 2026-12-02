---
title: "ExternalAppApproval()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Settings-only consent UI with independent, initially unchecked resource grants."
displayPath: "Renderer/View/Preference/ExternalAppApproval"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/ExternalAppApproval/functions/ExternalAppApproval.md"
symbolKind: "Function"
---
> **ExternalAppApproval**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/ExternalAppApproval.tsx:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/ExternalAppApproval.tsx#L13)

Settings-only consent UI with independent, initially unchecked resource grants.

## Parameters

### \_\_namedParameters

#### messages

\{ \}

Localized UI copy; app-supplied identities remain plain text.

#### onComplete?

() => `void`

Closes a standalone consent surface after its pending decisions finish.

#### showRegistrations?

`boolean` = `false`

Advanced settings also displays finalized registrations with revoke controls.

## Returns

`Element`
