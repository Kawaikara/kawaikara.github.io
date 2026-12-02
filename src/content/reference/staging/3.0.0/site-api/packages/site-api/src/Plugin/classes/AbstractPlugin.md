---
title: "AbstractPlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Base class for an optional feature attached to an active Provider. Kawaikara constructs the Plugin with a scoped context, invokes activate(), and revokes its authority before cleanup on disable or Provider retirement."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/classes/AbstractPlugin.md"
symbolKind: "Class"
---
Defined in: [packages/site-api/src/Plugin.ts:144](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L144)

Base class for an optional feature attached to an active Provider. Kawaikara
constructs the Plugin with a scoped context, invokes activate(), and revokes its
authority before cleanup on disable or Provider retirement.

## Constructors

### Constructor

> **new AbstractPlugin**(`context`): `AbstractPlugin`

Defined in: [packages/site-api/src/Plugin.ts:149](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L149)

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

Defined in: [packages/site-api/src/Plugin.ts:151](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L151)

The context value.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L146)

The subscriptions value.

## Methods

### activate()

> `abstract` **activate**(): `void` \| `Promise`\<`void`\>

Defined in: [packages/site-api/src/Plugin.ts:160](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L160)

Install this feature for the current activation. Read initial settings with
context.settings.get(); onChanged only observes later saves. Track registrations
with context.lifetime.track or subscriptions. Returning a rejected promise marks
activation as failed; do not leave untracked listeners or timers behind.

#### Returns

`void` \| `Promise`\<`void`\>

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Plugin.ts:177](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L177)

Dispose registrations stored in subscriptions. Kawaikara has already revoked
Plugin authority when cleanup begins, so do not initiate new privileged work
here. Overrides must preserve super.deactivate() and release their own
resources.

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/)

Defined in: [packages/site-api/src/Plugin.ts:163](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L163)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/site-api/PluginAPI/type-aliases/PluginPageAPI/)
