---
title: "SiteExternalBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site external browser contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteExternalBrowser.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:76](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L76)

Describes the site external browser contract.

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L88)

Ask the host to close the current temporary external-login browser and await its
close operation. This is cleanup, not a way to report login success.

#### Returns

`Promise`\<`void`\>

### login()

> **login**(`options`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/ExternalLoginResult/)\>

Defined in: [packages/site-api/src/SiteContext.ts:83](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L83)

Open the temporary external-login browser and synchronize its completed cookies
according to options. Resolves to completed or cancelled; setup, required-cookie
and strict synchronization failures may reject. Cancellation is not proof of
successful authentication.

#### Parameters

##### options

[`ExternalLoginOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/)

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/ExternalLoginResult/)\>
