---
title: "ExternalApps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Narrow Provider-facing facade, with no registration, installer or executable authority."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalApps.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L83)

Narrow Provider-facing facade, with no registration, installer or executable authority.

## Methods

### find()

> **find**(`appId`): `Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppInfo/) \| `undefined`\>

Defined in: [packages/site-api/src/ExternalApps.ts:90](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L90)

Discovers an application again on every call.

#### Parameters

##### appId

`string`

Stable application identity.

#### Returns

`Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppInfo/) \| `undefined`\>

Public metadata, or undefined when unknown or not currently installed.

#### Throws

If discovery fails unexpectedly.

### request()

> **request**(`appId`, `request`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppResult/)\>

Defined in: [packages/site-api/src/ExternalApps.ts:98](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L98)

Revalidates availability and dispatches a versioned adapter action.

#### Parameters

##### appId

`string`

Application selected by the Provider.

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppRequest/)

Adapter-owned action identity and optional parameters.

#### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/site-api/ExternalApps/type-aliases/ExternalAppResult/)\>

Handoff result; missing apps and disabled actions are ordinary failures.

#### Throws

If the adapter fails to discover or launch the application.
