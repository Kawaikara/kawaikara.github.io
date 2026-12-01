---
title: "PlaybackSourceValidation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Types.ts:39"
displayPath: "Renderer/View/Video/Types"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Types/interfaces/PlaybackSourceValidation.md"
symbolKind: "Interface"
---
Describes an in-progress playback source validation.

## Properties

### cancel

> `readonly` **cancel**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:41](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Types.ts#L41)

Cancels the validation listeners and timer.

#### Returns

`void`

### ready

> `readonly` **ready**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:43](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Types.ts#L43)

Resolves once the newly opened source has decodable video.
