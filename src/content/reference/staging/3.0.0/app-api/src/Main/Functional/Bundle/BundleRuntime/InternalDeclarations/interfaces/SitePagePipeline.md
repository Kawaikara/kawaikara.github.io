---
title: "SitePagePipeline"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Application-owned page pipeline. It centralizes document lifecycle retries, frame traversal, failure isolation, diagnostics, and teardown for Providers."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SitePagePipeline.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:174](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L174)

Application-owned page pipeline. It centralizes document lifecycle retries,
frame traversal, failure isolation, diagnostics, and teardown for Providers.

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:215](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L215)

**`Internal`**

Kawaikara owns the pipeline lifecycle.

#### Returns

`void`

### execute()

> **execute**\<`T`\>(`id`, `source`, `signal?`, `userGesture?`): `Promise`\<`T`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:195](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L195)

Execute a JavaScript source string once in the current main document and return
its result. Logs and rethrows execution failures, inactive-view errors and
pre-execution cancellation. T is a compile-time expectation, not runtime
validation. Cancellation does not interrupt code already running in the page.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

##### userGesture?

`boolean`

Preserve activation only for operations directly requested by a user, such as playback.

#### Returns

`Promise`\<`T`\>

***

### executeInAllFrames()

> **executeInAllFrames**\<`T`\>(`id`, `source`, `signal?`): `Promise`\<readonly `T`[]\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:204](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L204)

Execute sequentially in the currently live main frame and descendant frames.
Returns only successful results; individual frame failures are skipped and
summarized in diagnostics. Cancellation or loss of the active view rejects the
operation. Results are not indexed by the original frame positions.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

#### Returns

`Promise`\<readonly `T`[]\>

***

### on()

> **on**(`phase`, `listener`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:211](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L211)

Subscribe to a page lifecycle signal and return an unsubscribe handle. Does not
replay earlier events or observe every SPA route transition. The host does not
await the callback before emitting later events; avoid assuming callbacks cannot
overlap.

#### Parameters

##### phase

[`SitePagePhase`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePagePhase/)

##### listener

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

***

### refresh()

> **refresh**(`id`): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:188](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L188)

Rebuild and rerun a registered injection in the current document/frame scope. An
unknown id rejects. Source creation or page execution failures are logged by the
pipeline; successful promise resolution is not proof that a DOM change occurred.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

***

### register()

> **register**(`injection`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:182](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L182)

Register an injection under a unique id and attach the requested lifecycle
hooks. Invalid ids, duplicate ids, empty/unknown phases and invalid frame scopes
throw. Returns a disposable that removes hooks and starts the optional cleanup
script. Lifecycle execution failures are logged rather than thrown from
registration.

#### Parameters

##### injection

[`SitePageInjection`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SitePageInjection/)

#### Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

***

### sendKeyPress()

> **sendKeyPress**(`key`): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:213](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L213)

Send one trusted keyboard press to the active page.

#### Parameters

##### key

`string`

#### Returns

`void`
