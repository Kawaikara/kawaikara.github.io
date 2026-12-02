---
title: "WebExtensionMenu"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "공용 브라우저 adapter가 해석하는 DOM 삽입 규칙입니다. 실행할 JavaScript를 전달하는 계약이 아닙니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionMenu.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L64)

공용 브라우저 adapter가 해석하는 DOM 삽입 규칙입니다. 실행할 JavaScript를 전달하는 계약이 아닙니다.

## Properties

### buttonClass?

> `readonly` `optional` **buttonClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:94](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L94)

버튼에 적용할 선택적 CSS 클래스입니다.

### close?

> `readonly` `optional` **close?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:80](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L80)

현재 메뉴의 상위 요소를 최대 두 단계까지 지정할 수 있습니다. adapter는 임시로 숨기기 전에 크기·내용·소유권을 검증합니다.

***

### contentClass?

> `readonly` `optional` **contentClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:92](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L92)

내용 컨테이너에 적용할 선택적 CSS 클래스입니다.

***

### event

> `readonly` **event**: `"contextmenu"` \| `"click"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;contextmenu&quot; | &quot;click&quot;</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:68](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L68)

메뉴 삽입을 요청하는 신뢰된 페이지 이벤트입니다.

***

### iconClass?

> `readonly` `optional` **iconClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:88](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L88)

아이콘에 적용할 선택적 CSS 클래스입니다.

***

### iconText?

> `readonly` `optional` **iconText?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:86](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L86)

Provider가 제공하는 선택적 일반 텍스트 아이콘입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:66](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L66)

Provider 안에서 이 DOM 삽입 규칙을 구분하는 안정적인 식별자입니다.

***

### itemClass

> `readonly` **itemClass**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:84](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L84)

새로 생성한 노드에만 부착할 CSS 클래스 목록입니다.

***

### items

> `readonly` **items**: readonly [`WebExtensionItem`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionItem/"><code>readonly WebExtensionItem[]</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:72](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L72)

표시할 메뉴 항목을 명시적으로 선언한 순서입니다.

***

### labelClass?

> `readonly` `optional` **labelClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:90](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L90)

라벨에 적용할 선택적 CSS 클래스입니다.

***

### layout

> `readonly` **layout**: `"menu-item"` \| `"button-list"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;menu-item&quot; | &quot;button-list&quot;</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:82](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L82)

브라우저에 포함된 렌더링 형식입니다. 원격 실행 HTML을 제공할 수 없습니다.

***

### placement?

> `readonly` `optional` **placement?**: `"prepend"` \| `"append"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;prepend&quot; | &quot;append&quot;</code></span>

정의 위치: [packages/site-api/src/WebExtension.ts:74](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L74)

대상 컨테이너의 처음 또는 끝에 삽입할지 지정합니다.

***

### requireVideo?

> `readonly` `optional` **requireVideo?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:70](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L70)

이벤트 발생 영역 안에 영상이 있어야 하는지 지정합니다.

***

### target

> `readonly` **target**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:78](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L78)

새로 만든 노드를 삽입할 컨테이너 선택자입니다.

***

### trigger

> `readonly` **trigger**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:76](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L76)

이벤트 대상에서 가장 가까운 일치 영역을 찾을 선택자입니다.
