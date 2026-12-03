---
title: "configureUpdateInstaller"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Configure native downloaded-code verification and installation."
displayPath: "Main/Platform/Updates"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/Updates/variables/configureUpdateInstaller.md"
symbolKind: "Variable"
---
> `const` **configureUpdateInstaller**: (`updater`, `executable`, `logger`) => `void` = `implementation.configureUpdateInstaller`

Defined in: [src/Main/Platform/Updates.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Updates.ts#L19)

Configure native downloaded-code verification and installation.

Configure the platform's installer and downloaded-code verification requirements.

## Parameters

### updater

`AppUpdater`

### executable

`string`

### logger

[`UpdateLogger`](/api/staging/3.0.0/app/Main/Platform/UpdateLogger/interfaces/UpdateLogger/)

## Returns

`void`
