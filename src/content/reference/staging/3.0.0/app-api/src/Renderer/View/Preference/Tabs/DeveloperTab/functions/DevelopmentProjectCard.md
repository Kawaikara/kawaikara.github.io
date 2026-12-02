---
title: "DevelopmentProjectCard()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Performs the development project card operation."
displayPath: "Renderer/View/Preference/Tabs/DeveloperTab"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/Tabs/DeveloperTab/functions/DevelopmentProjectCard.md"
symbolKind: "Function"
---
> **DevelopmentProjectCard**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/Tabs/DeveloperTab.tsx:281](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/Tabs/DeveloperTab.tsx#L281)

Performs the development project card operation.

## Parameters

### \_\_namedParameters

#### actionId?

`string`

The action ID value.

#### disabled

`boolean`

Whether the disabled option is enabled.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onDetach

(`projectId`) => `Promise`\<`void`\>

Callback used to handle on detach.

#### onRebuild

(`projectId`) => `Promise`\<`void`\>

Callback used to handle on rebuild.

#### onSetHotReload

(`projectId`, `enabled`) => `Promise`\<`void`\>

Callback used to handle on set hot reload.

#### project

[`DevelopmentBundleProjectInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentBundleProjectInfo/)

The project value.

## Returns

`Element`
