---
title: "APPLICATION_LOG_SOURCES"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Every application-owned source that can be selected in logging preferences."
displayPath: "Common/Logging"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/Logging/variables/APPLICATION_LOG_SOURCES.md"
symbolKind: "Variable"
---
> `const` **APPLICATION\_LOG\_SOURCES**: `object`

Defined in: [src/Common/Logging.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/Logging.ts#L14)

Every application-owned source that can be selected in logging preferences.

## Type Declaration

### application

> `readonly` **application**: `object`

The application lifecycle source.

#### application.id

> **id**: `string`

The stable preference and metadata ID.

#### application.label

> **label**: `string`

The user-facing source label.

#### application.scope

> **scope**: `string`

The electron-log scope prefix.

### bundleDevelopment

> `readonly` **bundleDevelopment**: `object`

The Bundle development manager source.

#### bundleDevelopment.id

> **id**: `string`

The stable preference and metadata ID.

#### bundleDevelopment.label

> **label**: `string`

The user-facing source label.

#### bundleDevelopment.scope

> **scope**: `string`

The electron-log scope prefix.

### electron

> `readonly` **electron**: `object`

The Electron runtime source.

#### electron.id

> **id**: `string`

The stable preference and metadata ID.

#### electron.label

> **label**: `string`

The user-facing source label.

#### electron.scope

> **scope**: `string`

The electron-log scope prefix.

### externalApps

> `readonly` **externalApps**: `object`

The external application transport source.

#### externalApps.id

> **id**: `string`

The stable preference and metadata ID.

#### externalApps.label

> **label**: `string`

The user-facing source label.

#### externalApps.scope

> **scope**: `string`

The electron-log scope prefix.

### ipcManager

> `readonly` **ipcManager**: `object`

The IPC manager source.

#### ipcManager.id

> **id**: `string`

The stable preference and metadata ID.

#### ipcManager.label

> **label**: `string`

The user-facing source label.

#### ipcManager.scope

> **scope**: `string`

The electron-log scope prefix.

### pictureInPicture

> `readonly` **pictureInPicture**: `object`

The picture-in-picture manager source.

#### pictureInPicture.id

> **id**: `string`

The stable preference and metadata ID.

#### pictureInPicture.label

> **label**: `string`

The user-facing source label.

#### pictureInPicture.scope

> **scope**: `string`

The electron-log scope prefix.

### rendererOverlay

> `readonly` **rendererOverlay**: `object`

The overlay renderer source.

#### rendererOverlay.id

> **id**: `string`

The stable preference and metadata ID.

#### rendererOverlay.label

> **label**: `string`

The user-facing source label.

#### rendererOverlay.scope

> **scope**: `string`

The electron-log scope prefix.

### rendererPictureInPicture

> `readonly` **rendererPictureInPicture**: `object`

The picture-in-picture renderer source.

#### rendererPictureInPicture.id

> **id**: `string`

The stable preference and metadata ID.

#### rendererPictureInPicture.label

> **label**: `string`

The user-facing source label.

#### rendererPictureInPicture.scope

> **scope**: `string`

The electron-log scope prefix.

### rendererSite

> `readonly` **rendererSite**: `object`

The Provider site renderer source.

#### rendererSite.id

> **id**: `string`

The stable preference and metadata ID.

#### rendererSite.label

> **label**: `string`

The user-facing source label.

#### rendererSite.scope

> **scope**: `string`

The electron-log scope prefix.

### rendererVideo

> `readonly` **rendererVideo**: `object`

The Video renderer source.

#### rendererVideo.id

> **id**: `string`

The stable preference and metadata ID.

#### rendererVideo.label

> **label**: `string`

The user-facing source label.

#### rendererVideo.scope

> **scope**: `string`

The electron-log scope prefix.

### rendererViewer

> `readonly` **rendererViewer**: `object`

The viewer renderer source.

#### rendererViewer.id

> **id**: `string`

The stable preference and metadata ID.

#### rendererViewer.label

> **label**: `string`

The user-facing source label.

#### rendererViewer.scope

> **scope**: `string`

The electron-log scope prefix.

### updates

> `readonly` **updates**: `object`

The update manager source.

#### updates.id

> **id**: `string`

The stable preference and metadata ID.

#### updates.label

> **label**: `string`

The user-facing source label.

#### updates.scope

> **scope**: `string`

The electron-log scope prefix.

### windowManager

> `readonly` **windowManager**: `object`

The window manager source.

#### windowManager.id

> **id**: `string`

The stable preference and metadata ID.

#### windowManager.label

> **label**: `string`

The user-facing source label.

#### windowManager.scope

> **scope**: `string`

The electron-log scope prefix.
