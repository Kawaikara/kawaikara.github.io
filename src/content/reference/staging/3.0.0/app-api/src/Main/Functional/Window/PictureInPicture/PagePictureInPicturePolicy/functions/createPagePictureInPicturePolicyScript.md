---
title: "createPagePictureInPicturePolicyScript()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy.ts:49"
displayPath: "Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy/functions/createPagePictureInPicturePolicyScript.md"
symbolKind: "Function"
---
> **createPagePictureInPicturePolicyScript**(`options?`): `string`

Defined in: [src/Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy.ts:49](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy.ts#L49)

Resolves application defaults and Provider selector declarations.

ProviderManager.installPagePictureInPicturePolicy() is the only caller. The
executable page-world TypeScript lives in
Main/Inject/PagePictureInPicturePolicy.ts so this Functional module contains
policy selection only.

## Parameters

### options?

[`PagePictureInPicturePolicyOptions`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PagePictureInPicturePolicy/InternalDeclarations/interfaces/PagePictureInPicturePolicyOptions/) = `{}`

## Returns

`string`
