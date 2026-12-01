---
title: "createOrderedSiteGroups()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/Domain/MenuOrder.ts:11"
displayPath: "Renderer/Domain/MenuOrder"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/Domain/MenuOrder/functions/createOrderedSiteGroups.md"
symbolKind: "Function"
---
> **createOrderedSiteGroups**(`sites`, `preferences?`): [`SiteMenuGroup`](/api/staging/3.0.0/app/Renderer/Domain/MenuOrder/type-aliases/SiteMenuGroup/)[]

Defined in: [src/Renderer/Domain/MenuOrder.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/Domain/MenuOrder.ts#L11)

Creates the ordered site groups.

## Parameters

### sites

readonly [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

### preferences?

`Pick`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/), `"menuCategoryOrder"` \| `"menuSiteOrder"`\>

## Returns

[`SiteMenuGroup`](/api/staging/3.0.0/app/Renderer/Domain/MenuOrder/type-aliases/SiteMenuGroup/)[]
