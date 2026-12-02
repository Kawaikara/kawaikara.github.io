---
title: "ManagerResolver"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the manager resolver contract."
displayPath: "Main/DependencyInjection/ManagerContainer"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/DependencyInjection/ManagerContainer/interfaces/ManagerResolver.md"
symbolKind: "Interface"
---
Defined in: [src/Main/DependencyInjection/ManagerContainer.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/DependencyInjection/ManagerContainer.ts#L12)

Describes the manager resolver contract.

## Methods

### resolve()

> **resolve**\<`T`\>(`token`): `T`

Defined in: [src/Main/DependencyInjection/ManagerContainer.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/DependencyInjection/ManagerContainer.ts#L14)

Resolves the operation.

#### Type Parameters

##### T

`T`

#### Parameters

##### token

[`ManagerToken`](/api/staging/3.0.0/app/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken/)\<`T`\>

#### Returns

`T`
