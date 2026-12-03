---
title: "ProviderManifestPictureInPictureDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "manifest가 소유하는 PiP 활성화 스위치입니다. 사이트별 동작은 @provider()에서 정의합니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/interfaces/ProviderManifestPictureInPictureDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Plugin.ts:241](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L241)

manifest가 소유하는 PiP 활성화 스위치입니다. 사이트별 동작은 @provider()에서 정의합니다.

## Properties

### enabled?

> `readonly` `optional` **enabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Plugin.ts:243](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L243)

이 기능을 활성화할지 지정합니다.
