---
title: "DevelopmentConnection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Native development-only rendezvous and authenticated handoff transport. One product is bound to one development environment until explicitly revoked. Registration, resource permissions and executable action implementations remain with the host."
displayPath: "Main/Functional/ExternalApps/DevelopmentConnection"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:88](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L88)

Native development-only rendezvous and authenticated handoff transport.
One product is bound to one development environment until explicitly revoked.
Registration, resource permissions and executable action implementations remain with the host.

## Constructors

### Constructor

> **new DevelopmentConnection**(`stateFile`, `appIds`, `directory?`, `iconCache?`): `DevelopmentConnection`

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:141](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L141)

#### Parameters

##### stateFile

`string`

Private durable host identity and approved client credentials.

##### appIds

readonly `string`[]

Trusted adapter identities; remote peers cannot introduce executable adapters.

##### directory?

`string` = `DEVELOPMENT_DISCOVERY_DIRECTORY`

Discovery override for isolated tests.

##### iconCache?

[`ExternalAppIconCache`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/classes/ExternalAppIconCache/)

The icon cache value.

#### Returns

`DevelopmentConnection`

## Properties

### appIds

> `private` `readonly` **appIds**: `Set`\<`string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;string&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:152](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L152)

Allowed identities are supplied by currently loaded Provider integrations.

### authority?

> `private` `optional` **authority?**: [`DevelopmentConnectionAuthority`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/interfaces/DevelopmentConnectionAuthority/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/interfaces/DevelopmentConnectionAuthority/"><code>DevelopmentConnectionAuthority</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:92](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L92)

The authority value.

***

### bootstrap

> `private` `readonly` **bootstrap**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:106](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L106)

The bootstrap value.

***

### closed

> `private` **closed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L130)

The closed value.

***

### connecting

> `private` **connecting**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L124)

The connecting value.

***

### directory

> `private` `readonly` **directory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `DEVELOPMENT_DISCOVERY_DIRECTORY`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:144](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L144)

Discovery override for isolated tests.

***

### generations

> `private` `readonly` **generations**: `Map`\<`string`, `number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, number&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:126](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L126)

The generations value.

***

### iconCache?

> `readonly` `optional` **iconCache?**: [`ExternalAppIconCache`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/classes/ExternalAppIconCache/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/classes/ExternalAppIconCache/"><code>ExternalAppIconCache</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:146](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L146)

The icon cache value.

***

### live

> `private` `readonly` **live**: `Map`\<`string`, `number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, number&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:108](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L108)

The live value.

***

### pending

> `private` `readonly` **pending**: `Map`\<`string`, \{ `active`: () => `boolean`; `appId`: `string`; `deepLink`: `string`; `resolve`: (`accepted`) => `void`; \}\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, { active: () =&gt; boolean; appId: string; deepLink: string; resolve: (accepted) =&gt; void; }&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:110](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L110)

The pending value.

***

### reconciling?

> `private` `optional` **reconciling?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:134](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L134)

The reconciling value.

***

### server?

> `private` `optional` **server?**: `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Server&lt;*typeof* IncomingMessage, *typeof* ServerResponse&gt;</code></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:90](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L90)

The server value.

***

### state

> `private` **state**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:94](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L94)

The state value.

#### automatic?

> `optional` **automatic?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Whether the automatic option is enabled.

#### bindings

> **bindings**: `Record`\<`string`, [`Binding`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/InternalDeclarations/interfaces/Binding/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/InternalDeclarations/interfaces/Binding/"><code>Record&lt;string, Binding&gt;</code></a></span>

The bindings value.

#### hostId

> **hostId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The host ID value.

***

### stateFile

> `private` `readonly` **stateFile**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:142](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L142)

Private durable host identity and approved client credentials.

***

### timer?

> `private` `optional` **timer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L132)

The timer value.

***

### writes

> `private` **writes**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:128](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L128)

The writes value.

## Accessors

### automatic

#### Get Signature

> **get** **automatic**(): `boolean`

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:326](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L326)

Returns the automatic.

##### Returns

`boolean`

## Methods

### acceptConnection()

> `private` **acceptConnection**(`request`, `existing`, `authenticated`): `Promise`\<`unknown`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:410](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L410)

Commits one binding only while the captured consent generation remains current.

#### Parameters

##### request

[`Binding`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/InternalDeclarations/interfaces/Binding/) & `object`

##### existing

[`Binding`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/InternalDeclarations/interfaces/Binding/) \| `undefined`

##### authenticated

`boolean`

#### Returns

`Promise`\<`unknown`\>

***

### allowApp()

> **allowApp**(`id`): `void`

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:154](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L154)

Adds a validated Provider-owned app identity without approving its registration.

#### Parameters

##### id

`string`

#### Returns

`void`

***

### candidates()

> **candidates**(): `Promise`\<`object`[]\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:272](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L272)

Lists running supported apps without exposing rendezvous credentials to Renderer.

#### Returns

`Promise`\<`object`[]\>

***

### connect()

> **connect**(`clientId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:290](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L290)

Requests a handshake from a selected live client. Consent remains in the normal registration flow.

#### Parameters

##### clientId

`string`

#### Returns

`Promise`\<`void`\>

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:386](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L386)

Unpublishes the running host, retains approved bindings and settles pending work.

#### Returns

`Promise`\<`void`\>

***

### forget()

> **forget**(`appId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:364](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L364)

Drops credentials and all queued work after registration revocation.

#### Parameters

##### appId

`string`

#### Returns

`Promise`\<`void`\>

***

### handle()

> `private` **handle**(`route`, `value`): `Promise`\<`unknown`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:479](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L479)

Dispatches only the fixed protocol operations; no remote code, shell commands or paths.

#### Parameters

##### route

`string` \| `undefined`

##### value

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`unknown`\>

***

### launch()

> **launch**(`appId`, `deepLink`, `active?`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:336](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L336)

Queues one handoff and waits for receiver acknowledgment, bounded to ten seconds/32 requests.

#### Parameters

##### appId

`string`

##### deepLink

`string`

##### active?

() => `boolean`

#### Returns

`Promise`\<`void`\>

***

### online()

> **online**(`appId`): `boolean`

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:331](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L331)

True only while this authenticated peer is actively polling; never searches installed apps.

#### Parameters

##### appId

`string`

#### Returns

`boolean`

***

### persist()

> `private` **persist**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:402](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L402)

Serializes credential snapshots so revoke cannot be overwritten by a concurrent connection.

#### Returns

`Promise`\<`void`\>

***

### reconcile()

> **reconcile**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:245](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L245)

Applies durable peer revocations even when the peer is no longer running.

#### Returns

`Promise`\<`void`\>

***

### removeApp()

> **removeApp**(`id`): `void`

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:158](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L158)

Stops discovery/handshakes for an integration whose last Provider was unloaded.

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setAutomatic()

> **setAutomatic**(`enabled`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:307](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L307)

Controls discovery invitations; existing approved bindings continue to work.

#### Parameters

##### enabled

`boolean`

#### Returns

`Promise`\<`void`\>

***

### start()

> **start**(`authority`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/DevelopmentConnection.ts:164](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/DevelopmentConnection.ts#L164)

Loads bindings, starts an IPv4 loopback listener, then publishes this running host.

#### Parameters

##### authority

[`DevelopmentConnectionAuthority`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/interfaces/DevelopmentConnectionAuthority/)

#### Returns

`Promise`\<`void`\>
