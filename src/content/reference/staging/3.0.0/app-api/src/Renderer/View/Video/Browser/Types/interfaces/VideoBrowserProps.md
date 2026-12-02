---
title: "VideoBrowserProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the video browser props contract."
displayPath: "Renderer/View/Video/Browser/Types"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Browser/Types/interfaces/VideoBrowserProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Browser/Types.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L19)

Describes the video browser props contract.

## Properties

### backendLabel

> `readonly` **backendLabel**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:29](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L29)

The backend label value.

### backendWarning?

> `readonly` `optional` **backendWarning?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L31)

The backend warning value.

***

### canClose

> `readonly` **canClose**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L27)

Whether the close option is enabled.

***

### initialDirectory?

> `readonly` `optional` **initialDirectory?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L21)

The initial directory value.

***

### labels

> `readonly` **labels**: [`VideoBrowserMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoBrowserMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoBrowserMessages/"><code>VideoBrowserMessages</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L23)

The labels value.

***

### onClose

> `readonly` **onClose**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L33)

Callback used to handle on close.

#### Returns

`void`

***

### onOpenHls

> `readonly` **onOpenHls**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:35](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L35)

Callback used to handle on open hls.

#### Returns

`void`

***

### onOpenVideo

> `readonly` **onOpenVideo**: (`request`, `directory`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(request, directory) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L37)

Callback used to handle on open video.

#### Parameters

##### request

###### directory

`string`

The directory value.

###### displayName

`string`

The display name value.

###### kind

`"local"`

The kind value.

###### path

`string`

The path value.

###### url

`string`

The URL value.

##### directory

`string`

#### Returns

`void`

***

### onSelectFile

> `readonly` **onSelectFile**: () => `Promise`\<[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/"><code>() =&gt; Promise&lt;VideoOpenRequest | null&gt;</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L48)

Callback used to handle on select file.

#### Returns

`Promise`\<[`VideoOpenRequest`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoOpenRequest/) \| `null`\>

***

### theme

> `readonly` **theme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Renderer/View/Video/Browser/Types.ts:25](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Browser/Types.ts#L25)

The theme value.
