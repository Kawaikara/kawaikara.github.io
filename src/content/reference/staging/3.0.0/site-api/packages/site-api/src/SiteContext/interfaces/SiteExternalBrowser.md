---
title: "SiteExternalBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:76"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteExternalBrowser.md"
symbolKind: "Interface"
---
Describes the site external browser contract.

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:80](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L80)

Closes the operation.

#### Returns

`Promise`\<`void`\>

### login()

> **login**(`options`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/ExternalLoginResult/)\>

Defined in: [packages/site-api/src/SiteContext.ts:78](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L78)

Performs the login operation.

#### Parameters

##### options

[`ExternalLoginOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/)

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/ExternalLoginResult/)\>
