---
title: "ownEventConnections()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Captures synchronous registrations on one emitter and owns only those listeners."
displayPath: "Main/Functional/Window/EventConnections"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/EventConnections/functions/ownEventConnections.md"
symbolKind: "Function"
---
> **ownEventConnections**(`emitter`, `ended`, `connect`): () => `void`

Defined in: [src/Main/Functional/Window/EventConnections.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/EventConnections.ts#L15)

Captures synchronous registrations on one emitter and owns only those listeners.

## Parameters

### emitter

`EventEmitter`

Native window or renderer emitter whose registrations are scoped.

### ended

`"closed"` \| `"destroyed"`

Lifetime-ending event that automatically releases this scope.

### connect

() => `void`

Synchronous registration callback; do not defer subscriptions to a promise or timer.

## Returns

An idempotent disposer that preserves listeners present before connect ran.

() => `void`

## Throws

The original setup error after registrations made by connect are removed.

## Remarks

Ownership is determined by comparing listener snapshots, including once wrappers.
This does not own handlers registered through other APIs or on other emitters;
those need their own scopes. Call dispose explicitly when retiring a still-live host.
