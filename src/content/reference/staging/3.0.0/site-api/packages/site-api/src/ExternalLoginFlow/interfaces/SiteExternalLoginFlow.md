---
title: "SiteExternalLoginFlow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "Describes the site external login flow contract."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalLoginFlow/interfaces/SiteExternalLoginFlow.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalLoginFlow.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalLoginFlow.ts#L20)

Describes the site external login flow contract.

## Extends

- [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L10)

Release resources owned by this registration. The concrete registration defines
whether release is synchronous and whether errors propagate.

#### Returns

`void`

#### Inherited from

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/#dispose)

### handleAction()

> **handleAction**(`action`): `Promise`\<`boolean`\>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalLoginFlow.ts#L27)

Return false for unrelated action ids. For the configured login action, start
external login and refresh its page bridge afterward; a repeated action while
login is pending is treated as handled without opening another browser. Login
failures propagate and always clear the pending flag.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### refresh()

> **refresh**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalLoginFlow.ts#L33)

Reapply the registered login-button bridge to the current document. The flow
must still be registered; do not call after disposal. Uses the page pipeline’s
refresh error semantics.

#### Returns

`Promise`\<`void`\>
