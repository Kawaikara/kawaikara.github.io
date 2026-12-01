---
title: "resolvePictureInPictureSize()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defined in: src/Common/PictureInPicture.ts:176"
displayPath: "Common/PictureInPicture"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Common/PictureInPicture/functions/resolvePictureInPictureSize.md"
symbolKind: "Function"
---
> **resolvePictureInPictureSize**(`preference`, `videoAspectRatio?`, `orientation?`): `object`

Defined in: [src/Common/PictureInPicture.ts:176](https://github.com/fabyday/kawaikara/blob/8d72d56/Common/PictureInPicture.ts#L176)

Resolves the picture in picture size.

## Parameters

### preference

[`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)

### videoAspectRatio?

`number`

### orientation?

`"landscape"` \| `"portrait"`

## Returns

### height

> `readonly` **height**: `number`

The height value.

### width

> `readonly` **width**: `number`

The width value.
