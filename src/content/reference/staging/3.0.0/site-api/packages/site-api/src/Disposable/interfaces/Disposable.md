---
title: "Disposable"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Disposable"
description: "A resource registration whose dispose() releases owned listeners, timers or other handles. Implementations should tolerate repeated disposal."
displayPath: "Disposable"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Disposable/interfaces/Disposable.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Disposable.ts:5](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L5)

A resource registration whose dispose() releases owned listeners, timers or
other handles. Implementations should tolerate repeated disposal.

## Extended by

- [`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L10)

Release resources owned by this registration. The concrete registration defines
whether release is synchronous and whether errors propagate.

#### Returns

`void`
