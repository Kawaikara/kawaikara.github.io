---
title: "ScopedCapabilityRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One activation's service registry. No global registrations survive a site switch."
displayPath: "Main/Functional/Bundle/Plugin/CapabilityRegistry"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Plugin/CapabilityRegistry/classes/ScopedCapabilityRegistry.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts#L9)

One activation's service registry. No global registrations survive a site switch.

## Constructors

### Constructor

> **new ScopedCapabilityRegistry**(): `ScopedCapabilityRegistry`

#### Returns

`ScopedCapabilityRegistry`

## Properties

### entries

> `private` `readonly` **entries**: `Map`\<`string`, `object`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, object&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts#L11)

Entries retain identity so replacement cannot revive a stale facade.

## Methods

### forScope()

> **forScope**(`assertActive`, `track`): [`CapabilityRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/CapabilityRegistry/)

Defined in: [src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts#L13)

Public operations are fenced for both the owner and the consuming scope.

#### Parameters

##### assertActive

() => `void`

##### track

\<`T`\>(`item`) => `T`

#### Returns

[`CapabilityRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/CapabilityRegistry/)

### key()

> `private` **key**(`token`): `string`

Defined in: [src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts:81](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Plugin/CapabilityRegistry.ts#L81)

Runtime validation also covers untyped installed JavaScript bundles.

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/CapabilityToken/)\<`object`\>

#### Returns

`string`
