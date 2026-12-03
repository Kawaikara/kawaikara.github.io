---
title: "ExternalAppCallbackEventHandler"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Adapter-owned event processing; true retires the request after duplicate-delivery grace. The payload is decoded but untrusted. Implementations must validate their own event schema and match the host-issued request ID; throwing rejects the callback."
displayPath: "Main/Functional/ExternalApps/ExternalAppCallbackServer"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCallbackServer/type-aliases/ExternalAppCallbackEventHandler.md"
symbolKind: "Type Alias"
---
> **ExternalAppCallbackEventHandler** = (`value`, `requestId`) => `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppCallbackServer.ts#L54)

Adapter-owned event processing; true retires the request after duplicate-delivery grace.
The payload is decoded but untrusted. Implementations must validate their own
event schema and match the host-issued request ID; throwing rejects the callback.

## Parameters

### value

`unknown`

### requestId

`string`

## Returns

`boolean`
