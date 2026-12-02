---
title: "WindowInputState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Live window state used to interpret a key without retaining stale UI state."
displayPath: "Main/Functional/Window/WindowInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Window/WindowInput/interfaces/WindowInputState.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/WindowInput.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L25)

Live window state used to interpret a key without retaining stale UI state.

## Properties

### active

> **active**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L29)

Whether this surface currently accepts application input.

### closeMenuOnEscape

> **closeMenuOnEscape**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L39)

Whether Escape may dismiss the menu.

***

### editing

> **editing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L31)

Whether focus is inside an editor.

***

### overlay?

> `optional` **overlay?**: [`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/"><code>OverlayView</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L37)

Visible application overlay, if any.

***

### pageTabNavigation?

> `optional` **pageTabNavigation?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L33)

Whether a remote page control owns Tab traversal; absent on app-owned surfaces.

***

### sitePlaybackShortcut?

> `optional` **sitePlaybackShortcut?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L35)

Whether the active Provider claims Space for playback on the current URL.

***

### surface

> **surface**: [`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/"><code>WindowInputSurface</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L27)

Surface receiving this input.

***

### videoPictureInPicture

> **videoPictureInPicture**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L43)

Whether Video is in a host without a menu.

***

### videoVisible

> **videoVisible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/WindowInput.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/WindowInput.ts#L41)

Whether the internal Video provider is active.
