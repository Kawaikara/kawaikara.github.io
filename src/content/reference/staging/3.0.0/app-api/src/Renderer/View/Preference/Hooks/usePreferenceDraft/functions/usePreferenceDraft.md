---
title: "usePreferenceDraft()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/usePreferenceDraft.ts:36"
displayPath: "Renderer/View/Preference/Hooks/usePreferenceDraft"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/usePreferenceDraft/functions/usePreferenceDraft.md"
symbolKind: "Function"
---
> **usePreferenceDraft**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/usePreferenceDraft.ts:36](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/usePreferenceDraft.ts#L36)

Coordinates preference draft behavior for this View.

## Parameters

### \_\_namedParameters

[`PreferenceDraftOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceDraft/InternalDeclarations/type-aliases/PreferenceDraftOptions/)

## Returns

### checkForUpdates

> **checkForUpdates**: () => `Promise`\<`void`\>

Performs the check for updates operation.

#### Returns

`Promise`\<`void`\>

### completeBack

> **completeBack**: () => `void`

#### Returns

`void`

### hasChanges

> **hasChanges**: `boolean`

### openApplicationLink

> **openApplicationLink**: (`id`) => `Promise`\<`void`\>

Opens the application link.

#### Parameters

##### id

[`ApplicationLinkId`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLinkId/)

#### Returns

`Promise`\<`void`\>

### requestBack

> **requestBack**: () => `void`

#### Returns

`void`

### runPreferenceAction

> **runPreferenceAction**: \<`Result`\>(`policy`, `action`) => `Promise`\<`Result` \| `undefined`\>

Runs the preference action.

#### Type Parameters

##### Result

`Result`

#### Parameters

##### policy

[`PreferenceActionPolicy`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/PreferenceActionPolicy/)

##### action

() => `Promise`\<`Result`\>

#### Returns

`Promise`\<`Result` \| `undefined`\>

### save

> **save**: () => `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>

Saves the operation.

#### Returns

`Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) \| `undefined`\>

### updateDraft

> **updateDraft**: (`patch`) => `void`

Updates the draft.

#### Parameters

##### patch

[`PreferencePatch`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PreferencePatch/)

#### Returns

`void`
