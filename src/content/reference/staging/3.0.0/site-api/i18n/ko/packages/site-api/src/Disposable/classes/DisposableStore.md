---
title: "DisposableStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Disposable"
description: "Disposable 집합을 관리합니다. clear()는 현재 항목을 해제하고 재사용을 허용합니다. dispose()는 저장소를 영구 종료하며 이후 추가된 항목도 즉시 해제합니다."
displayPath: "Disposable"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Disposable/classes/DisposableStore.md"
symbolKind: "Class"
---
정의 위치: [packages/site-api/src/Disposable.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L18)

Disposable 집합을 관리합니다. clear()는 현재 항목을 해제하고 재사용을 허용합니다. dispose()는 저장소를 영구 종료하며 이후 추가된 항목도 즉시 해제합니다.

## Implements

- [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

## Constructors

### Constructor

> **new DisposableStore**(): `DisposableStore`

#### Returns

`DisposableStore`

## Properties

### disposed

> `private` **disposed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Disposable.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L22)

저장소가 영구 종료되어 새 자원을 즉시 해제해야 하는 상태인지 나타냅니다.

### items

> `private` `readonly` **items**: `Set`\<[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/"><code>Set&lt;Disposable&gt;</code></a></span>

정의 위치: [packages/site-api/src/Disposable.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L20)

해제할 자원 객체를 중복 없이 추적하는 내부 집합입니다.

## Methods

### add()

> **add**\<`T`\>(`item`): `T`

정의 위치: [packages/site-api/src/Disposable.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L29)

자원을 추적하고 같은 객체를 반환합니다. 저장소가 이미 종료되었다면 즉시 해제합니다. 같은 객체는 Set으로 중복 제거하며 해제 중 오류는 호출자에게 전달됩니다.

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

#### Parameters

##### item

`T`

#### Returns

`T`

***

### clear()

> **clear**(): `void`

정의 위치: [packages/site-api/src/Disposable.ts:44](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L44)

추가 순서대로 해제하며 실패한 항목도 집합에서 제거합니다. 하나가 예외를 던지면 해당 순회가 중단되고 나머지는 남습니다. 저장소 자체는 계속 재사용할 수 있습니다.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

정의 위치: [packages/site-api/src/Disposable.ts:59](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Disposable.ts#L59)

저장소를 먼저 종료 상태로 표시한 뒤 자원을 해제합니다. 반복 호출은 즉시 반환합니다. 자식 해제가 실패한 경우 다음 dispose()가 남은 항목을 재시도하지 않으므로 각 자원 구현에서 정리 실패를 처리해야 합니다.

#### Returns

`void`

#### Implementation of

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/#dispose)
