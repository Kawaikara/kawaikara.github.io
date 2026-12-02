---
title: "ExternalAppPermissionCards()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Grouped permission cards; changing presentation never adds undeclared grants."
displayPath: "Renderer/View/Preference/ExternalAppPermissionCards"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/ExternalAppPermissionCards/functions/ExternalAppPermissionCards.md"
symbolKind: "Function"
---
> **ExternalAppPermissionCards**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/ExternalAppPermissionCards.tsx:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/ExternalAppPermissionCards.tsx#L39)

Grouped permission cards; changing presentation never adds undeclared grants.

## Parameters

### \_\_namedParameters

#### choices

[`ExternalAppPermissionChoices`](/api/staging/3.0.0/app/Common/ExternalApps/type-aliases/ExternalAppPermissionChoices/)

Currently selected original declaration IDs.

#### cookieChoice?

`string`

Present for a single runtime cookie prompt.

#### disabled

`boolean`

Prevents changes while a decision is being submitted.

#### messages

\{ \}

Shared localized approval copy.

#### onChoices

(`value`) => `void`

Updates the pending registration grants without saving them.

#### onCookieChoice

(`value`) => `void`

Updates a runtime cookie choice without granting it until confirmation.

#### permissions

readonly [`ExternalAppPermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppPermission/)[]

Declarations filtered to the exact prompt scope by the caller.

## Returns

`Element`
