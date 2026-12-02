---
title: "createUpdateSiteTransitionSurfaceScript()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates the backing-page update command with a small locale-backed payload."
displayPath: "Main/Inject/SiteTransitionSurface"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Inject/SiteTransitionSurface/functions/createUpdateSiteTransitionSurfaceScript.md"
symbolKind: "Function"
---
> **createUpdateSiteTransitionSurfaceScript**(`state`, `messages`, `locale`, `theme`): `string`

Defined in: [src/Main/Inject/SiteTransitionSurface.ts:74](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Inject/SiteTransitionSurface.ts#L74)

Creates the backing-page update command with a small locale-backed payload.

## Parameters

### state

[`SiteTransitionState`](/api/staging/3.0.0/app/Common/SiteTransition/interfaces/SiteTransitionState/) \| `undefined`

### messages

[`SiteTransitionMessages`](/api/staging/3.0.0/app/Main/Inject/SiteTransitionSurface/type-aliases/SiteTransitionMessages/)

### locale

`string`

### theme

[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)

## Returns

`string`
