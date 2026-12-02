---
title: "PictureInPictureSubtitleController"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "활성 PiP 플레이어 frame마다 생성하는 Provider 소유 자막 adapter입니다."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L2)

활성 PiP 플레이어 frame마다 생성하는 Provider 소유 자막 adapter입니다.

## Methods

### dispose()

> **dispose**(): `void` \| `Promise`\<`void`\>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L6)

변경한 스타일을 복구하고 observer·리스너를 해제합니다. 여러 번 호출해도 안전해야 합니다.

#### Returns

`void` \| `Promise`\<`void`\>

### setScale()

> **setScale**(`scale`): `void` \| `Promise`\<`void`\>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L4)

원래 자막 크기를 기준으로 절대 배율을 적용합니다. 1은 원래 크기이며 현재 크기에 배율을 누적해서 곱하는 방식이 아닙니다.

#### Parameters

##### scale

`number`

#### Returns

`void` \| `Promise`\<`void`\>
