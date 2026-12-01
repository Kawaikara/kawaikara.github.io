---
title: "SiteExternalLoginFlow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "Defined in: packages/site-api/src/ExternalLoginFlow.ts:20"
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/ExternalLoginFlow/interfaces/SiteExternalLoginFlow.md"
symbolKind: "Interface"
---
Describes the site external login flow contract.

## Extends

- [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:4](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L4)

Releases the operation.

#### Returns

`void`

#### Inherited from

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/#dispose)

### handleAction()

> **handleAction**(`action`): `Promise`\<`boolean`\>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:22](https://github.com/fabyday/kawaikara/blob/8d72d56/ExternalLoginFlow.ts#L22)

Handles the action.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### refresh()

> **refresh**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:24](https://github.com/fabyday/kawaikara/blob/8d72d56/ExternalLoginFlow.ts#L24)

Performs the refresh operation.

#### Returns

`Promise`\<`void`\>
