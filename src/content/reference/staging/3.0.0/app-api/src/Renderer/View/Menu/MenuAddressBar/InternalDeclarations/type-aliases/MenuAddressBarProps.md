---
title: "MenuAddressBarProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/MenuAddressBar.tsx:13"
displayPath: "Renderer/View/Menu/MenuAddressBar/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/MenuAddressBar/InternalDeclarations/type-aliases/MenuAddressBarProps.md"
symbolKind: "Type Alias"
---
> **MenuAddressBarProps** = `Pick`\<`ReturnType`\<*typeof* [`useMenuState`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useMenuState/functions/useMenuState/)\>, `"addressError"` \| `"addressFailureKey"` \| `"navigationLoading"` \| `"navigationState"` \| `"activeAddressSuggestion"` \| `"addressLoading"` \| `"addressInputRef"` \| `"addressFocused"` \| `"address"` \| `"setAddress"` \| `"setAddressError"` \| `"setAddressCopied"` \| `"setAddressSuggestionsDismissed"` \| `"setActiveAddressSuggestion"` \| `"setAddressFocused"` \| `"addressCopied"`\> & `Pick`\<`ReturnType`\<*typeof* [`useAddressNavigation`](/api/staging/3.0.0/app/Renderer/View/Menu/Hooks/useAddressNavigation/functions/useAddressNavigation/)\>, `"openAddress"` \| `"navigateAddressHistory"` \| `"openAddressValue"` \| `"copyAddress"` \| `"chooseAddressSuggestion"`\> & `object`

Defined in: [src/Renderer/View/Menu/MenuAddressBar.tsx:13](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/MenuAddressBar.tsx#L13)

Inputs for the MenuAddressBar section.

## Type Declaration

### addressHelp

> `readonly` **addressHelp**: `string`

The addressHelp value for this section.

### addressSuggestions

> `readonly` **addressSuggestions**: [`AddressSuggestion`](/api/staging/3.0.0/app/Renderer/View/Menu/Logic/AddressSuggestions/interfaces/AddressSuggestion/)[]

The addressSuggestions value for this section.

### addressSuggestionsVisible

> `readonly` **addressSuggestionsVisible**: `boolean`

The addressSuggestionsVisible value for this section.

### messages

> `readonly` **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value for this section.
