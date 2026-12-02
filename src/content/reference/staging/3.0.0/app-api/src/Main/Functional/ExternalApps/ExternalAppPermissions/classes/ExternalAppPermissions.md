---
title: "ExternalAppPermissions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns serialized consent and durable grants. Closing/canceling a prompt never registers an app."
displayPath: "Main/Functional/ExternalApps/ExternalAppPermissions"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppPermissions/classes/ExternalAppPermissions.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L35)

Owns serialized consent and durable grants. Closing/canceling a prompt never registers an app.

## Constructors

### Constructor

> **new ExternalAppPermissions**(`statePath?`, `showApproval?`): `ExternalAppPermissions`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:79](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L79)

#### Parameters

##### statePath?

`string`

Private local JSON store; omit for ephemeral tests.

##### showApproval?

() => `void`

Focuses the trusted settings UI after a prompt has been queued.

#### Returns

`ExternalAppPermissions`

## Properties

### epochs

> `private` `readonly` **epochs**: `Map`\<`string`, `number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, number&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L50)

Revocation generations prevent reapproval from resurrecting old host handles.

### invocationGrants

> `private` `readonly` **invocationGrants**: `WeakMap`\<[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/), readonly `string`[]\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/"><code>WeakMap&lt;ExternalAppRegistration, readonly string[]&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L37)

Invocation grants are attached only to the exact result, never global registration state.

***

### pending?

> `private` `optional` **pending?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:68](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L68)

Current single-use approval request and its completion callback.

#### approval

> **approval**: [`ExternalAppApproval`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppApproval/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppApproval/"><code>ExternalAppApproval</code></a></span>

Pending declaration and opaque decision ID, with no secret resource values.

#### resolve

> **resolve**: (`decision`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(decision) =&gt; void</code></a></span>

Completes the prompt with selected grant IDs; undefined means cancellation.

##### Parameters

###### decision

[`ExternalAppDecision`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/InternalDeclarations/interfaces/ExternalAppDecision/) \| `undefined`

##### Returns

`void`

***

### queue

> `private` **queue**: `Promise`\<`unknown`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;unknown&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L64)

Serializes registration prompts so the UI reviews one app at a time.

***

### ready

> `private` `readonly` **ready**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:62](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L62)

Initial persisted-state read; failures prevent registration rather than granting defaults.

***

### registrations

> `private` `readonly` **registrations**: `Map`\<`string`, [`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/"><code>Map&lt;string, ExternalAppRegistration&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L60)

Finalized grants indexed by app identity; candidates are excluded.

***

### showApproval

> `private` `readonly` **showApproval**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:81](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L81)

Focuses the trusted settings UI after a prompt has been queued.

#### Returns

`void`

***

### statePath?

> `private` `readonly` `optional` **statePath?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:80](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L80)

Private local JSON store; omit for ephemeral tests.

***

### writes

> `private` **writes**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:66](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L66)

Serializes atomic state-file replacements without persisting any resource values.

## Methods

### allows()

> **allows**(`descriptor`, `permissionId`, `providerId?`): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:167](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L167)

Checks live, declaration-bound authority for one Provider, without reading any data.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

##### permissionId

`string`

##### providerId?

`string`

#### Returns

`boolean`

***

### allowsOnce()

> **allowsOnce**(`descriptor`, `permissionId`, `providerId?`): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:148](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L148)

Checks whether an invocation-only grant still belongs to the live declaration and Provider policy.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

##### permissionId

`string`

##### providerId?

`string`

#### Returns

`boolean`

***

### configureProvider()

> **configureProvider**(`descriptor`, `grant`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:302](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L302)

Replaces one Provider's policy from trusted settings and invalidates outstanding resource handles.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

Current adapter declaration, used to validate permission identities and kinds.

##### grant

[`ExternalAppProviderGrant`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProviderGrant/)

Complete replacement policy for one currently declared Provider/app pair.

#### Returns

`Promise`\<`void`\>

#### Throws

Invalid policy, unregistered app, or a persistence failure. Never grants new host primitives.

***

### decide()

> **decide**(`id`, `grants`, `remember?`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:531](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L531)

Resolves the currently displayed single-use registration prompt.

#### Parameters

##### id

`string`

Opaque prompt identity supplied only to the trusted settings UI.

##### grants

readonly `string`[] \| `undefined`

Approved permission IDs; [] registers without grants, undefined cancels.

##### remember?

`boolean` = `false`

On a cookie prompt, persist approval for this Provider instead of one read.

#### Returns

`void`

#### Throws

Expired identities or undeclared permission IDs without changing pending state.

***

### decideChoices()

> **decideChoices**(`id`, `value`): `void`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:489](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L489)

Validates per-permission choices before resolving a registration prompt.

#### Parameters

##### id

`string`

##### value

`unknown`

#### Returns

`void`

***

### epoch()

> **epoch**(`appId`): `number`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L52)

Current revocation generation, invalidating previously issued host facades.

#### Parameters

##### appId

`string`

#### Returns

`number`

***

### get()

> **get**(`descriptor`): `Promise`\<[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/) \| `undefined`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L138)

Returns only grants matching this exact declaration; changed adapters are unregistered.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

#### Returns

`Promise`\<[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/) \| `undefined`\>

***

### load()

> `private` **load**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:86](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L86)

Loads only structural grant records; malformed data never grants access.

#### Returns

`Promise`\<`void`\>

***

### prompt()

> `private` **prompt**(`approval`): `Promise`\<[`ExternalAppDecision`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/InternalDeclarations/interfaces/ExternalAppDecision/) \| `undefined`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:194](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L194)

Shows one bounded consent prompt; callers must hold the serialized decision queue.

#### Parameters

##### approval

[`ExternalAppApproval`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppApproval/)

#### Returns

`Promise`\<[`ExternalAppDecision`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/InternalDeclarations/interfaces/ExternalAppDecision/) \| `undefined`\>

***

### register()

> **register**(`descriptor`, `provider?`): `Promise`\<[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/) \| `undefined`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:346](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L346)

Requests individual grants and finalizes registration only after explicit approval.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

Validated immutable app declaration.

##### provider?

[`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/)

Trusted caller identity; each Provider receives separate initial consent.

#### Returns

`Promise`\<[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/) \| `undefined`\>

Registration (including an empty grant set), or undefined on cancel/timeout.

#### Remarks

Concurrent requests for an unchanged app share the first persisted decision.

***

### requestCookies()

> **requestCookies**(`descriptor`, `provider`, `permissionId`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:229](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L229)

Authorizes one cookie read, asking again unless this Provider has a remembered decision.

#### Parameters

##### descriptor

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)

Exact registered app declaration.

##### provider

[`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/)

Main-selected Provider identity for the originating resource.

##### permissionId

`string`

Declared cookie permission; URL permissions cannot use this API.

#### Returns

`Promise`\<`boolean`\>

False on denial, cancellation, expiration or any intervening revocation.

#### Remarks

Contains no cookie values. The host must recheck the resource after this await.

***

### resourceEpoch()

> **resourceEpoch**(`appId`, `providerId?`): `string`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L56)

Combines app revocation and Provider-policy generations without revoking other Providers.

#### Parameters

##### appId

`string`

##### providerId?

`string`

#### Returns

`string`

***

### revoke()

> **revoke**(`appId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:565](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L565)

Revokes saved/pending authority and all previously issued host handles.

#### Parameters

##### appId

`string`

Registered product identity; unknown identities are harmless.

#### Returns

`Promise`\<`void`\>

Completion of the atomic removal from the local grant store.

#### Throws

Storage errors; in-memory authority remains revoked even if persistence fails.

***

### save()

> `private` **save**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:122](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L122)

Persists a captured snapshot atomically and serializes mutations across apps.

#### Returns

`Promise`\<`void`\>

***

### status()

> **status**(): `Promise`\<[`ExternalAppSettingsState`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppSettingsState/)\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:574](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L574)

Returns a clone safe for the settings Renderer; never includes cookie data.

#### Returns

`Promise`\<[`ExternalAppSettingsState`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppSettingsState/)\>

***

### takeInvocationGrants()

> **takeInvocationGrants**(`registration`): readonly `string`[]

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:42](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L42)

Consumes one registration result's temporary authority; callers bind it to their resource.

#### Parameters

##### registration

[`ExternalAppRegistration`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppRegistration/)

#### Returns

readonly `string`[]
