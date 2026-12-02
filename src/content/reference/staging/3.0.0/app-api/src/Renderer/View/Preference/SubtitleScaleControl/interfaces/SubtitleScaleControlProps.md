---
title: "SubtitleScaleControlProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Shared percentage-based typography preference control."
displayPath: "Renderer/View/Preference/SubtitleScaleControl"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/SubtitleScaleControl/interfaces/SubtitleScaleControlProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:5](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L5)

Shared percentage-based typography preference control.

## Properties

### description

> `readonly` **description**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L9)

Explain the scope and original-size default.

### disabled?

> `readonly` `optional` **disabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L15)

Disable while preferences are saving.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:7](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L7)

Accessible setting title.

***

### onChange

> `readonly` **onChange**: (`scale`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(scale) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L17)

Persist the next absolute font multiplier.

#### Parameters

##### scale

`number`

#### Returns

`void`

***

### rangeMessage

> `readonly` **rangeMessage**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L11)

Localized supported-range warning; {min}/{max} come from the shared limits.

***

### value

> `readonly` **value**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/SubtitleScaleControl.tsx:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/SubtitleScaleControl.tsx#L13)

Absolute font multiplier, not a pixel size.
