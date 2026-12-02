---
title: "ShortFormVideoDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Kawaikara가 이해하는 표준 숏폼 기능입니다. Provider가 기능을 선언하면 앱이 일반 창·PiP 단축키와 설정 저장을 제공합니다."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ShortFormVideo/interfaces/ShortFormVideoDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ShortFormVideo.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ShortFormVideo.ts#L45)

Kawaikara가 이해하는 표준 숏폼 기능입니다. Provider가 기능을 선언하면 앱이 일반 창·PiP 단축키와 설정 저장을 제공합니다.

## Properties

### autoAdvance?

> `readonly` `optional` **autoAdvance?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ShortFormVideo.ts#L51)

자동으로 다음 숏폼 영상으로 넘어가는 기능의 설정 선언입니다.

#### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

저장된 값이 없을 때 스위치에 적용할 기본 boolean 값입니다.

#### settingKey

> `readonly` **settingKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

해당 기능의 값을 저장하고 읽을 Provider 내부 설정 key입니다.

### next?

> `readonly` `optional` **next?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ShortFormVideo.ts#L49)

다음 숏폼 영상 이동 기능을 제공하는지 선언합니다.

***

### previous?

> `readonly` `optional` **previous?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ShortFormVideo.ts#L47)

이전 숏폼 영상 이동 기능을 제공하는지 선언합니다.

***

### publisherBan?

> `readonly` `optional` **publisherBan?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ShortFormVideo.ts#L58)

게시자 차단 목록을 저장할 설정 key 선언입니다.

#### settingKey

> `readonly` **settingKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

해당 기능의 값을 저장하고 읽을 Provider 내부 설정 key입니다.
