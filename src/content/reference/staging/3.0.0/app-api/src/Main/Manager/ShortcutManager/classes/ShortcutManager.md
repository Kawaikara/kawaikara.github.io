---
title: "ShortcutManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Matches and dispatches feature-supplied shortcuts without interpreting their actions."
displayPath: "Main/Manager/ShortcutManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/ShortcutManager/classes/ShortcutManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ShortcutManager.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L9)

Matches and dispatches feature-supplied shortcuts without interpreting their actions.

## Constructors

### Constructor

> **new ShortcutManager**(`source`): `ShortcutManager`

Defined in: [src/Main/Manager/ShortcutManager.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L21)

Creates a dispatcher without registering OS shortcuts yet.

#### Parameters

##### source

[`ShortcutSource`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutSource/)

Live binding, override and routing callbacks owned by application composition.

#### Returns

`ShortcutManager`

#### Remarks

Definitions must have unique IDs. Feature permissions and action semantics
belong to the supplied handlers, not this manager.

## Properties

### registered

> `private` `readonly` **registered**: `Map`\<`string`, `string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, string&gt;</code></a></span>

Defined in: [src/Main/Manager/ShortcutManager.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L11)

Global registrations owned by this manager, keyed by stable binding ID.

### source

> `private` `readonly` **source**: [`ShortcutSource`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutSource/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutSource/"><code>ShortcutSource</code></a></span>

Defined in: [src/Main/Manager/ShortcutManager.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L21)

Live binding, override and routing callbacks owned by application composition.

***

### suspended

> `private` **suspended**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/ShortcutManager.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L13)

Disposal suspends dispatch until an explicit refresh, such as failed-update recovery.

## Methods

### accelerator()

> `private` **accelerator**(`binding`, `overrides`): `string`

Defined in: [src/Main/Manager/ShortcutManager.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L124)

Resolves explicit overrides, including disabled empty strings.

#### Parameters

##### binding

[`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)

##### overrides

`Readonly`\<`Record`\<`string`, `string`\>\>

#### Returns

`string`

***

### dispatch()

> `private` **dispatch**(`binding`): `void`

Defined in: [src/Main/Manager/ShortcutManager.ts:132](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L132)

Contains handler failures from both synchronous callbacks and returned promises.

#### Parameters

##### binding

[`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [src/Main/Manager/ShortcutManager.ts:114](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L114)

Releases owned global shortcuts and suspends dispatch; safe to call repeatedly.

#### Returns

`void`

***

### handleInput()

> **handleInput**(`input`, `editing?`): `boolean`

Defined in: [src/Main/Manager/ShortcutManager.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L31)

Matches local input and invokes the first eligible handler.

#### Parameters

##### input

`Input`

Electron key event; composition and non-key-down events are ignored.

##### editing?

`boolean` = `false`

Whether an editor currently owns input, false by default.

#### Returns

`boolean`

True when consumed, including dispatched actions that later fail.

#### Remarks

Repetition and editing eligibility come from binding metadata. Routing may
reserve an event or delegate it to the renderer before matching begins.

***

### refreshGlobalShortcut()

> **refreshGlobalShortcut**(): `void`

Defined in: [src/Main/Manager/ShortcutManager.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ShortcutManager.ts#L54)

Reconciles OS-global registrations against current definitions and overrides.

#### Returns

`void`

#### Remarks

Only registrations owned by this manager are removed. The first eligible
binding wins a duplicate accelerator; externally owned accelerators are left alone.
Call after relevant feature state or preferences change. Also resumes dispatch after dispose().
