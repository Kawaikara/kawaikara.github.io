---
title: "usePreferenceState()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/usePreferenceState.ts:22"
displayPath: "Renderer/View/Preference/Hooks/usePreferenceState"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/usePreferenceState/functions/usePreferenceState.md"
symbolKind: "Function"
---
> **usePreferenceState**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/usePreferenceState.ts:22](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/usePreferenceState.ts#L22)

Coordinates preference state behavior for this View.

## Parameters

### \_\_namedParameters

[`PreferenceStateOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceState/InternalDeclarations/type-aliases/PreferenceStateOptions/)

## Returns

`object`

### appInfo

> **appInfo**: [`ApplicationInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationInfo/) \| `undefined`

### bundleActionId

> **bundleActionId**: `string` \| `undefined`

### bundleNotice

> **bundleNotice**: `string` \| `undefined`

### bundles

> **bundles**: [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]

### bundleTabActivation

> **bundleTabActivation**: `number`

### checkingUpdates

> **checkingUpdates**: `boolean`

### dataActionId

> **dataActionId**: `string` \| `undefined`

### dataNotice

> **dataNotice**: `string` \| `undefined`

### developerYouTubeStatus

> **developerYouTubeStatus**: [`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/) \| `undefined`

### developmentActionId

> **developmentActionId**: `string` \| `undefined`

### developmentNotice

> **developmentNotice**: `string` \| `undefined`

### developmentState

> **developmentState**: [`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/) \| `undefined`

### discardConfirmationOpen

> **discardConfirmationOpen**: `boolean`

### displays

> **displays**: [`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]

### draftPreferences

> **draftPreferences**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`

### error

> **error**: `string` \| `undefined`

### graphicsRestartRequest

> **graphicsRestartRequest**: [`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/) \| `undefined`

### installingBundle

> **installingBundle**: `boolean`

### logViewerMessages

> **logViewerMessages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)

### logViewerOpen

> **logViewerOpen**: `boolean`

### menuOrderEditorOpen

> **menuOrderEditorOpen**: `boolean`

### messages

> **messages**: [`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

### resolvedLocale

> **resolvedLocale**: `string`

### runtimeBundles

> **runtimeBundles**: [`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

### savedPreferences

> **savedPreferences**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`

### saving

> **saving**: `boolean`

### setAppInfo

> **setAppInfo**: `Dispatch`\<`SetStateAction`\<[`ApplicationInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationInfo/) \| `undefined`\>\>

### setBundleActionId

> **setBundleActionId**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setBundleNotice

> **setBundleNotice**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setBundles

> **setBundles**: `Dispatch`\<`SetStateAction`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]\>\>

### setBundleTabActivation

> **setBundleTabActivation**: `Dispatch`\<`SetStateAction`\<`number`\>\>

### setCheckingUpdates

> **setCheckingUpdates**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setDataActionId

> **setDataActionId**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setDataNotice

> **setDataNotice**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setDeveloperYouTubeStatus

> **setDeveloperYouTubeStatus**: `Dispatch`\<`SetStateAction`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/) \| `undefined`\>\>

### setDevelopmentActionId

> **setDevelopmentActionId**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setDevelopmentNotice

> **setDevelopmentNotice**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setDevelopmentState

> **setDevelopmentState**: `Dispatch`\<`SetStateAction`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/) \| `undefined`\>\>

### setDiscardConfirmationOpen

> **setDiscardConfirmationOpen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setDisplays

> **setDisplays**: `Dispatch`\<`SetStateAction`\<[`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]\>\>

### setDraftPreferences

> **setDraftPreferences**: `Dispatch`\<`SetStateAction`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>\>

### setError

> **setError**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setGraphicsRestartRequest

> **setGraphicsRestartRequest**: `Dispatch`\<`SetStateAction`\<[`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/) \| `undefined`\>\>

### setInstallingBundle

> **setInstallingBundle**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setLogViewerMessages

> **setLogViewerMessages**: `Dispatch`\<`SetStateAction`\<[`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)\>\>

### setLogViewerOpen

> **setLogViewerOpen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setMenuOrderEditorOpen

> **setMenuOrderEditorOpen**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setMessages

> **setMessages**: `Dispatch`\<`SetStateAction`\<[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)\>\>

### setResolvedLocale

> **setResolvedLocale**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setRuntimeBundles

> **setRuntimeBundles**: `Dispatch`\<`SetStateAction`\<[`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]\>\>

### setSavedPreferences

> **setSavedPreferences**: `Dispatch`\<`SetStateAction`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>\>

### setSaving

> **setSaving**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setShortcutConflict

> **setShortcutConflict**: `Dispatch`\<`SetStateAction`\<[`ShortcutConflict`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/ShortcutConflict/) \| `undefined`\>\>

### setUpdateCheckResult

> **setUpdateCheckResult**: `Dispatch`\<`SetStateAction`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/) \| `undefined`\>\>

### shortcutConflict

> **shortcutConflict**: [`ShortcutConflict`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/ShortcutConflict/) \| `undefined`

### updateCheckResult

> **updateCheckResult**: [`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/) \| `undefined`
