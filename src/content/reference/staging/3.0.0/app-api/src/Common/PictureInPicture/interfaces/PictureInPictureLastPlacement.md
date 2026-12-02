---
title: "PictureInPictureLastPlacement"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the picture in picture last placement contract."
displayPath: "Common/PictureInPicture"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/PictureInPicture/interfaces/PictureInPictureLastPlacement.md"
symbolKind: "Interface"
---
Defined in: [src/Common/PictureInPicture.ts:126](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L126)

Describes the picture in picture last placement contract.

## Properties

### displayId

> `readonly` **displayId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:128](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L128)

The display ID value.

### x?

> `readonly` `optional` **x?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:134](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L134)

Exact DIP coordinates for same-monitor restoration; absent in older preferences.

***

### xRatio

> `readonly` **xRatio**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:130](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L130)

The x ratio value.

***

### y?

> `readonly` `optional` **y?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:136](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L136)

Exact vertical DIP coordinate.

***

### yRatio

> `readonly` **yRatio**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:132](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/PictureInPicture.ts#L132)

The y ratio value.
