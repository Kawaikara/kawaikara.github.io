---
title: "MainProcessDebugger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Debug"
description: "Owns the optional Node Inspector endpoint used for trusted Bundle debugging. Hot reload remains independent: disabling this endpoint does not stop builds.ho up"
displayPath: "Debug/MainProcessDebugger"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Debug/MainProcessDebugger/classes/MainProcessDebugger.md"
symbolKind: "Class"
---
Defined in: [src/Debug/MainProcessDebugger.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L12)

Owns the optional Node Inspector endpoint used for trusted Bundle debugging.
Hot reload remains independent: disabling this endpoint does not stop builds.ho up

## Constructors

### Constructor

> **new MainProcessDebugger**(): `MainProcessDebugger`

#### Returns

`MainProcessDebugger`

## Properties

### enabled

> `private` **enabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Debug/MainProcessDebugger.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L16)

Whether the enabled option is enabled.

### error?

> `private` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Debug/MainProcessDebugger.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L20)

The error value.

***

### owned

> `private` **owned**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Debug/MainProcessDebugger.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L14)

The owned value.

***

### port

> `private` **port**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `9230`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Debug/MainProcessDebugger.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L18)

The port value.

## Methods

### configure()

> **configure**(`preferences`): [`DevelopmentDebuggerInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentDebuggerInfo/)

Defined in: [src/Debug/MainProcessDebugger.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L23)

Performs the configure operation.

#### Parameters

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

[`DevelopmentDebuggerInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentDebuggerInfo/)

***

### createVsCodeConfiguration()

> **createVsCodeConfiguration**(): `string`

Defined in: [src/Debug/MainProcessDebugger.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L73)

Creates the vs code configuration.

#### Returns

`string`

***

### disable()

> `private` **disable**(): `void`

Defined in: [src/Debug/MainProcessDebugger.ts:102](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L102)

Performs the disable operation.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [src/Debug/MainProcessDebugger.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L97)

Releases the operation.

#### Returns

`void`

***

### getState()

> **getState**(): [`DevelopmentDebuggerInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentDebuggerInfo/)

Defined in: [src/Debug/MainProcessDebugger.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Debug/MainProcessDebugger.ts#L58)

Returns the state.

#### Returns

[`DevelopmentDebuggerInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentDebuggerInfo/)
