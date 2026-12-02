---
title: "PluginViewPanelContent"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "PluginView에 표시할 내부 view 또는 sandbox HTML 문서의 구분 가능한 합집합입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/type-aliases/PluginViewPanelContent.md"
symbolKind: "Type Alias"
---
> **PluginViewPanelContent** = \{ `kind`: `"internal"`; `viewId`: `string`; \} \| \{ `html`: `string`; `kind`: `"html"`; \}

정의 위치: [packages/site-api/src/Provider.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L54)

PluginView에 표시할 내부 view 또는 sandbox HTML 문서의 구분 가능한 합집합입니다.

## Union Members

### Type Literal

\{ `kind`: `"internal"`; `viewId`: `string`; \}

#### kind

> `readonly` **kind**: `"internal"`

앱이 소유한 Renderer 패널입니다. 외부 Bundle은 새로운 view id를 추가할 수 없습니다.

#### viewId

> `readonly` **viewId**: `string`

앱에 이미 등록된 내부 view 식별자입니다.

### Type Literal

\{ `html`: `string`; `kind`: `"html"`; \}

#### html

> `readonly` **html**: `string`

sandbox 패널에 표시할 HTML 문서 문자열입니다.

#### kind

> `readonly` **kind**: `"html"`

Kawaikara IPC와 부모 origin에 접근할 수 없는 sandbox 문서입니다.
