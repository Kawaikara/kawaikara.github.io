---
title: "useMenuState()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Menu/Hooks/useMenuState.ts:16"
displayPath: "Renderer/View/Menu/Hooks/useMenuState"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Menu/Hooks/useMenuState/functions/useMenuState.md"
symbolKind: "Function"
---
> **useMenuState**(): `object`

Defined in: [src/Renderer/View/Menu/Hooks/useMenuState.ts:16](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Menu/Hooks/useMenuState.ts#L16)

Coordinates menu state behavior for this View.

## Returns

### activeAddressSuggestion

> **activeAddressSuggestion**: `number`

### address

> **address**: `string`

### addressCopied

> **addressCopied**: `boolean`

### addressCopiedTimer

> **addressCopiedTimer**: `RefObject`\<`number` \| `undefined`\>

### addressError

> **addressError**: `boolean`

### addressFailureKey

> **addressFailureKey**: `number`

### addressFocused

> **addressFocused**: `boolean`

### addressInputRef

> **addressInputRef**: `RefObject`\<`HTMLInputElement` \| `null`\>

### addressLoading

> **addressLoading**: `boolean`

### addressSuggestionsDismissed

> **addressSuggestionsDismissed**: `boolean`

### categoryElements

> **categoryElements**: `RefObject`\<`Map`\<`string`, `HTMLElement`\>\>

### closeTimer

> **closeTimer**: `RefObject`\<`number` \| `undefined`\>

### error

> **error**: `string` \| `undefined`

### externalAppRequest

> **externalAppRequest**: [`ExternalAppSetupRequest`](/api/staging/3.0.0/app/Common/ExternalAppResources/interfaces/ExternalAppSetupRequest/) \| `undefined`

The Main-authored companion setup request.

### kawaiShortcutActiveRef

> **kawaiShortcutActiveRef**: `RefObject`\<`boolean`\>

Whether Main-process close requests should cancel Kawai Shortcut first.

### kawaiShortcutPage

> **kawaiShortcutPage**: `number`

The current ten-site Kawai Shortcut page.

### localization

> **localization**: [`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/) \| `undefined`

### menuEntrySequence

> **menuEntrySequence**: `number`

### menuVisible

> **menuVisible**: `boolean`

### navigationLoading

> **navigationLoading**: `boolean`

### navigationState

> **navigationState**: [`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)

### pipFailureKey

> **pipFailureKey**: `number`

### pipFailureTimer

> **pipFailureTimer**: `RefObject`\<`number` \| `undefined`\>

### pipLoading

> **pipLoading**: `boolean`

### pipMode

> **pipMode**: [`PictureInPictureMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PictureInPictureMode/) \| `undefined`

### preferenceBackHandler

> **preferenceBackHandler**: `RefObject`\<(() => `void`) \| `undefined`\>

### preferenceReturnPending

> **preferenceReturnPending**: `RefObject`\<`boolean`\>

### preferences

> **preferences**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`

### previewTheme

> **previewTheme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/) \| `undefined`

### reduceMotion

> **reduceMotion**: `boolean` \| `null`

### selectedId

> **selectedId**: `string` \| `undefined`

### setActiveAddressSuggestion

> **setActiveAddressSuggestion**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setAddress

> **setAddress**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setAddressCopied

> **setAddressCopied**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setAddressError

> **setAddressError**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setAddressFailureKey

> **setAddressFailureKey**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setAddressFocused

> **setAddressFocused**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setAddressLoading

> **setAddressLoading**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setAddressSuggestionsDismissed

> **setAddressSuggestionsDismissed**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setError

> **setError**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setExternalAppRequest

> **setExternalAppRequest**: `Dispatch`\<`SetStateAction`\<[`ExternalAppSetupRequest`](/api/staging/3.0.0/app/Common/ExternalAppResources/interfaces/ExternalAppSetupRequest/) \| `undefined`\>\>

Updates the current setup request.

### setKawaiShortcutPage

> **setKawaiShortcutPage**: `Dispatch`\<`SetStateAction`\<`number`\>\>

Updates the current ten-site Kawai Shortcut page.

### setLocalization

> **setLocalization**: `Dispatch`\<`SetStateAction`\<[`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/) \| `undefined`\>\>

### setMenuEntrySequence

> **setMenuEntrySequence**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setMenuVisible

> **setMenuVisible**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setNavigationLoading

> **setNavigationLoading**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setNavigationState

> **setNavigationState**: `Dispatch`\<`SetStateAction`\<[`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)\>\>

### setPipFailureKey

> **setPipFailureKey**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setPipLoading

> **setPipLoading**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setPipMode

> **setPipMode**: `Dispatch`\<`SetStateAction`\<[`PictureInPictureMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PictureInPictureMode/) \| `undefined`\>\>

### setPreferences

> **setPreferences**: `Dispatch`\<`SetStateAction`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>\>

### setPreviewTheme

> **setPreviewTheme**: `Dispatch`\<`SetStateAction`\<[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/) \| `undefined`\>\>

### setSelectedId

> **setSelectedId**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setShortcutTargetCategory

> **setShortcutTargetCategory**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setSitePanelRefreshKey

> **setSitePanelRefreshKey**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setSites

> **setSites**: `Dispatch`\<`SetStateAction`\<[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]\>\>

### setSkipMenuEntryAnimation

> **setSkipMenuEntryAnimation**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setUpdatePanelView

> **setUpdatePanelView**: `Dispatch`\<`SetStateAction`\<`"status"` \| `"release-notes"`\>\>

### setUpdateState

> **setUpdateState**: `Dispatch`\<`SetStateAction`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`\>\>

### setView

> **setView**: `Dispatch`\<`SetStateAction`\<[`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)\>\>

### shortcutHighlightTimer

> **shortcutHighlightTimer**: `RefObject`\<`number` \| `undefined`\>

### shortcutTargetCategory

> **shortcutTargetCategory**: `string` \| `undefined`

### sitePanelRefreshKey

> **sitePanelRefreshKey**: `number`

### sites

> **sites**: [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

### skipMenuEntryAnimation

> **skipMenuEntryAnimation**: `boolean`

### updatePanelView

> **updatePanelView**: `"status"` \| `"release-notes"`

### updatePanelViewRef

> **updatePanelViewRef**: `RefObject`\<`"status"` \| `"release-notes"`\>

### updateState

> **updateState**: [`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`

### updateStateRef

> **updateStateRef**: `RefObject`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`\>

### view

> **view**: [`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)

### viewRef

> **viewRef**: `RefObject`\<[`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)\>
