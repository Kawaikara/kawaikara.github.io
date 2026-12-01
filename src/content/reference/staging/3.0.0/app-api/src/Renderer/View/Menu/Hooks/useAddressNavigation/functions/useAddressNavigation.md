---
title: "useAddressNavigation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useAddressNavigation.ts:26"
displayPath: "Renderer/View/Menu/Hooks/useAddressNavigation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useAddressNavigation/functions/useAddressNavigation.md"
symbolKind: "Function"
---
> **useAddressNavigation**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Menu/Hooks/useAddressNavigation.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useAddressNavigation.ts#L26)

Coordinates address navigation behavior for this View.

## Parameters

### \_\_namedParameters

[`AddressNavigationOptions`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useAddressNavigation/InternalDeclarations/type-aliases/AddressNavigationOptions/)

## Returns

### chooseAddressSuggestion

> **chooseAddressSuggestion**: (`suggestion`) => `void`

Performs the choose address suggestion operation.

#### Parameters

##### suggestion

[`AddressSuggestion`](/api/staging/3.0.0/app/Renderer/View/Menu/Logic/AddressSuggestions/interfaces/AddressSuggestion/)

#### Returns

`void`

### copyAddress

> **copyAddress**: () => `Promise`\<`void`\>

Copies the address.

#### Returns

`Promise`\<`void`\>

### navigateAddressHistory

> **navigateAddressHistory**: (`direction`) => `Promise`\<`void`\>

Performs the navigate address history operation.

#### Parameters

##### direction

`"back"` \| `"forward"`

#### Returns

`Promise`\<`void`\>

### openAddress

> **openAddress**: (`event`) => `Promise`\<`void`\>

Opens the address.

#### Parameters

##### event

`FormEvent`

#### Returns

`Promise`\<`void`\>

### openAddressValue

> **openAddressValue**: (`value`) => `Promise`\<`void`\>

Opens the address value.

#### Parameters

##### value

`string`

#### Returns

`Promise`\<`void`\>
