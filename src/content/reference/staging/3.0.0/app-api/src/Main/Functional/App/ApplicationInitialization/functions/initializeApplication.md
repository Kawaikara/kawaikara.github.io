---
title: "initializeApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/App/ApplicationInitialization.ts:52"
displayPath: "Main/Functional/App/ApplicationInitialization"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/App/ApplicationInitialization/functions/initializeApplication.md"
symbolKind: "Function"
---
> **initializeApplication**(`preInitialized`): `Promise`\<[`InitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationInitialization/interfaces/InitializedApplication/)\>

Defined in: [src/Main/Functional/App/ApplicationInitialization.ts:52](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/App/ApplicationInitialization.ts#L52)

Create, load, and connect managers after Electron is ready.

## Parameters

### preInitialized

[`PreInitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationPreInitialization/interfaces/PreInitializedApplication/)

## Returns

`Promise`\<[`InitializedApplication`](/api/staging/3.0.0/app/Main/Functional/App/ApplicationInitialization/interfaces/InitializedApplication/)\>
