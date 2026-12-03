---
title: "PluginRuntimeState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "실제 실행 상태는 저장된 활성화 희망 상태와 별개입니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginRuntimeState.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L100)

실제 실행 상태는 저장된 활성화 희망 상태와 별개입니다.

## Properties

### enabled

> `readonly` **enabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:104](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L104)

활성화가 실패했어도 유지되는 이 Provider의 사용자 활성화 설정입니다.

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:108](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L108)

진단용 일반 텍스트이며 HTML로 해석하면 안 됩니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L102)

등록된 Plugin 식별자입니다.

***

### state

> `readonly` **state**: `"disabled"` \| `"failed"` \| `"active"` \| `"inactive"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;disabled&quot; | &quot;failed&quot; | &quot;active&quot; | &quot;inactive&quot;</code></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:106](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PluginAPI.ts#L106)

앱이 관리하는 현재 실행 상태입니다.
