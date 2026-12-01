---
title: "AppInfoTab()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Tabs/AppInfoTab.tsx:19"
displayPath: "Renderer/View/Preference/Tabs/AppInfoTab"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Tabs/AppInfoTab/functions/AppInfoTab.md"
symbolKind: "Function"
---
> **AppInfoTab**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/AppInfoTab.tsx:19](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Tabs/AppInfoTab.tsx#L19)

Performs the app info tab operation.

## Parameters

### \_\_namedParameters

#### appInfo?

[`ApplicationInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationInfo/)

The app info value.

#### checkingUpdates

`boolean`

Whether the checking updates option is enabled.

#### developerYouTubeStatus?

[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)

The developer you tube status value.

#### locale?

`string`

The locale value.

#### logViewerMessages?

[`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)

Shared information labels and resolved UI locale.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onCheckForUpdates

() => `void` \| `Promise`\<`void`\>

Callback used to handle on check for updates.

#### onOpenLink

(`id`) => `void` \| `Promise`\<`void`\>

Callback used to handle on open link.

#### onOpenLogDirectory

() => `void` \| `Promise`\<`void`\>

Callback used to handle on open log directory.

#### onOpenLogViewer

() => `void`

Callback used to handle on open log viewer.

#### onUpdate

(`patch`) => `void`

Callback used to handle on update.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### saving

`boolean`

Whether the saving option is enabled.

#### updateCheckResult?

[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)

The update check result value.

## Returns

`Element`
