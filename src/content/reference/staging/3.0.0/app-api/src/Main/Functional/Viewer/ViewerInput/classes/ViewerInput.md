---
title: "ViewerInput"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns input state and lifecycle independently of application composition."
displayPath: "Main/Functional/Viewer/ViewerInput"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Viewer/ViewerInput/classes/ViewerInput.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L37)

Owns input state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new ViewerInput**(`host`, `logging`): `ViewerInput`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L41)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ViewerInputHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerInput/interfaces/ViewerInputHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

#### Returns

`ViewerInput`

## Properties

### editingWebContentsIds

> `readonly` **editingWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L49)

The editing web contents IDs value.

### host

> `private` `readonly` **host**: [`ViewerInputHost`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerInput/interfaces/ViewerInputHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerInput/interfaces/ViewerInputHost/"><code>ViewerInputHost</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L42)

Cross-feature capabilities.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L39)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:43](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L43)

Renderer logging service.

***

### shortcutHandler?

> `optional` **shortcutHandler?**: (`input`, `editing`) => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(input, editing) =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:90](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L90)

Callback used to handle shortcut handler.

#### Parameters

##### input

`Input`

##### editing

`boolean`

#### Returns

`boolean`

***

### spaceActionResolver?

> `optional` **spaceActionResolver?**: (`url`) => (() => `Promise`\<`boolean`\>) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(url) =&gt; (() =&gt; Promise&lt;boolean&gt;) | undefined</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L65)

Captures the current Provider's explicit Space action, independent of page button focus.

#### Parameters

##### url

`string`

#### Returns

(() => `Promise`\<`boolean`\>) \| `undefined`

***

### tabNavigationPolicyResolver?

> `optional` **tabNavigationPolicyResolver?**: (`url`) => `"menu"` \| `"controls"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>(url) =&gt; &quot;menu&quot; | &quot;controls&quot;</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:62](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L62)

Resolves the active Provider's route policy on every key, including SPA navigation.

#### Parameters

##### url

`string`

#### Returns

`"menu"` \| `"controls"`

***

### tabNavigationStates

> `private` `readonly` **tabNavigationStates**: `Map`\<`number`, `boolean`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;number, boolean&gt;</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L52)

Page controls currently owning Tab traversal, separate from text-editing shortcuts.

## Methods

### connectWindowInput()

> **connectWindowInput**(`contents`, `surface`): () => `void`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:143](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L143)

Connects a surface to live state without embedding key interpretation here.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

() => `void`

***

### dispatchWindowInput()

> **dispatchWindowInput**(`surface`, `action`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:120](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L120)

Applies semantic actions after the input adapter has resolved key policy.

#### Parameters

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

##### action

[`WindowInputAction`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputAction/)

#### Returns

`void`

***

### isEditingSurface()

> `private` **isEditingSurface**(`contents`, `surface`): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:78](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L78)

A host renderer may receive keys while an editor in its retained site view owns focus.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

`boolean`

***

### resolvePageTabNavigation()

> `private` **resolvePageTabNavigation**(`contents`): `boolean` \| `undefined`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:68](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L68)

Editors always retain traversal; player buttons may yield to the App menu.

#### Parameters

##### contents

`WebContents`

#### Returns

`boolean` \| `undefined`

***

### setEditingState()

> **setEditingState**(`webContentsId`, `editing`): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L100)

Sets the editing state.

#### Parameters

##### webContentsId

`number`

##### editing

`boolean`

#### Returns

`boolean`

***

### setShortcutHandler()

> **setShortcutHandler**(`handler`): `void`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:93](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L93)

Sets the shortcut handler.

#### Parameters

##### handler

(`input`, `editing`) => `boolean`

#### Returns

`void`

***

### setTabNavigationState()

> **setTabNavigationState**(`webContentsId`, `active`): `boolean`

Defined in: [src/Main/Functional/Viewer/ViewerInput.ts:55](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerInput.ts#L55)

Accepts navigation state only from the current remote site surface.

#### Parameters

##### webContentsId

`number`

##### active

`boolean`

#### Returns

`boolean`
