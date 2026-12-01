---
title: "BrowserProfilesTab()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Tabs/BrowserProfilesTab.tsx:20"
displayPath: "Renderer/View/Preference/Tabs/BrowserProfilesTab"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Tabs/BrowserProfilesTab/functions/BrowserProfilesTab.md"
symbolKind: "Function"
---
> **BrowserProfilesTab**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/BrowserProfilesTab.tsx:20](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Tabs/BrowserProfilesTab.tsx#L20)

Performs the browser profiles tab operation.

## Parameters

### \_\_namedParameters

#### bundles

readonly [`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

The bundles value.

#### dataActionId?

`string`

The data action ID value.

#### dataActionsDisabled

`boolean`

Whether the data actions disabled option is enabled.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onClearAllBrowserProfiles

() => `void` \| `Promise`\<`void`\>

Callback used to handle on clear all browser profiles.

#### onClearIsolatedSiteData

(`site`) => `void` \| `Promise`\<`void`\>

Callback used to handle on clear isolated site data.

#### onClearProfileData

(`profile`) => `void` \| `Promise`\<`void`\>

Callback used to handle on clear profile data.

#### onUpdate

(`patch`) => `void`

Callback used to handle on update.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### saving

`boolean`

Whether the saving option is enabled.

#### sites

readonly [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

The sites value.

## Returns

`Element`
