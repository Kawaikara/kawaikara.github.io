---
title: "WebExtensionResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "데스크톱 action이 브라우저에 요청할 수 있는 제한된 결과 형식입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionResult.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/WebExtension.ts:140](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L140)

데스크톱 action이 브라우저에 요청할 수 있는 제한된 결과 형식입니다.

## Properties

### clipboard?

> `readonly` `optional` **clipboard?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/WebExtension.ts:142](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L142)

클립보드 권한이 선언되었을 때만 복사할 수 있는 선택적 텍스트입니다.
