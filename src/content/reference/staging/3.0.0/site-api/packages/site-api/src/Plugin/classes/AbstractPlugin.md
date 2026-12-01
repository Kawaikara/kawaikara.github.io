---
title: "Abstract Class: AbstractPlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:140"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/classes/AbstractPlugin.md"
symbolKind: "Reference"
---
Represents the abstract plugin.

## Constructors

### Constructor

> **new AbstractPlugin**(`context`): `AbstractPlugin`

Defined in: [packages/site-api/src/Plugin.ts:145](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L145)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/)

The context value.

#### Returns

`AbstractPlugin`

## Properties

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:147](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L147)

The context value.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:142](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L142)

The subscriptions value.

## Methods

### activate()

> `abstract` **activate**(): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/Plugin.ts:151](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L151)

Performs the activate operation.

#### Returns

`void` \| `Promise`\<`void`\>

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Plugin.ts:163](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L163)

Performs the deactivate operation.

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/)

Defined in: [packages/site-api/src/Plugin.ts:154](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L154)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/)
