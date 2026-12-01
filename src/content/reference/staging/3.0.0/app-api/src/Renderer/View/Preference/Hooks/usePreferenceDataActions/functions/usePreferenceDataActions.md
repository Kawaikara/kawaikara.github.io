---
title: "usePreferenceDataActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/usePreferenceDataActions.ts:15"
displayPath: "Renderer/View/Preference/Hooks/usePreferenceDataActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/usePreferenceDataActions/functions/usePreferenceDataActions.md"
symbolKind: "Function"
---
> **usePreferenceDataActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/usePreferenceDataActions.ts:15](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/usePreferenceDataActions.ts#L15)

Coordinates preference data actions behavior for this View.

## Parameters

### \_\_namedParameters

[`PreferenceDataActionsOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceDataActions/InternalDeclarations/type-aliases/PreferenceDataActionsOptions/)

## Returns

### clearAllBrowserProfiles

> **clearAllBrowserProfiles**: () => `Promise`\<`void`\>

Clears the all browser profiles.

#### Returns

`Promise`\<`void`\>

### clearApplicationCache

> **clearApplicationCache**: () => `Promise`\<`void`\>

Clears the application cache.

#### Returns

`Promise`\<`void`\>

### clearBrowserProfileData

> **clearBrowserProfileData**: (`profile`) => `Promise`\<`void`\>

Clears the browser profile data.

#### Parameters

##### profile

[`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)

#### Returns

`Promise`\<`void`\>

### clearIsolatedSiteData

> **clearIsolatedSiteData**: (`site`) => `Promise`\<`void`\>

Clears the isolated site data.

#### Parameters

##### site

[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)

#### Returns

`Promise`\<`void`\>

### resetApplication

> **resetApplication**: () => `Promise`\<`void`\>

Resets the application.

#### Returns

`Promise`\<`void`\>
