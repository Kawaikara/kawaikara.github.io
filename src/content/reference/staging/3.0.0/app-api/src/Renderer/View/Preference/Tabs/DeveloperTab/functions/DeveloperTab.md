---
title: "DeveloperTab()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Tabs/DeveloperTab.tsx:15"
displayPath: "Renderer/View/Preference/Tabs/DeveloperTab"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Tabs/DeveloperTab/functions/DeveloperTab.md"
symbolKind: "Function"
---
> **DeveloperTab**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/DeveloperTab.tsx:15](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Tabs/DeveloperTab.tsx#L15)

Performs the developer tab operation.

## Parameters

### \_\_namedParameters

#### actionId?

`string`

The action ID value.

#### developmentState?

[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)

The development state value.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### notice?

`string`

The notice value.

#### onAddProject

() => `Promise`\<`void`\>

Callback used to handle on add project.

#### onCopyVsCodeConfiguration

() => `Promise`\<`void`\>

Callback used to handle on copy vs code configuration.

#### onDetachProject

(`projectId`) => `Promise`\<`void`\>

Callback used to handle on detach project.

#### onOpenDevTools

(`mode`) => `Promise`\<`void`\>

Callback used to handle on open dev tools.

#### onRebuildProject

(`projectId`) => `Promise`\<`void`\>

Callback used to handle on rebuild project.

#### onSetHotReload

(`projectId`, `enabled`) => `Promise`\<`void`\>

Callback used to handle on set hot reload.

#### onUpdate

(`patch`) => `void`

Callback used to handle on update.

#### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

The preferences value.

#### saving

`boolean`

Whether the saving option is enabled.

## Returns

`Element`
