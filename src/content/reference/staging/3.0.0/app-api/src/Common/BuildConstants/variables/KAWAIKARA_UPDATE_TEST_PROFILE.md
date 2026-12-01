---
title: "__KAWAIKARA_UPDATE_TEST_PROFILE__"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defined in: src/Common/BuildConstants.d.ts:27"
displayPath: "Common/BuildConstants"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Common/BuildConstants/variables/KAWAIKARA_UPDATE_TEST_PROFILE.md"
symbolKind: "Variable"
---
> `const` **\_\_KAWAIKARA\_UPDATE\_TEST\_PROFILE\_\_**: \{ `feedUrl`: `string`; `stateRoot`: `string`; \} \| `null`

Defined in: [src/Common/BuildConstants.d.ts:27](https://github.com/fabyday/kawaikara/blob/8d72d56/Common/BuildConstants.d.ts#L27)

Isolated update-test settings; always null in normal builds.

## Union Members

### Type Literal

\{ `feedUrl`: `string`; `stateRoot`: `string`; \}

#### feedUrl

> `readonly` **feedUrl**: `string`

Loopback feed retained across installer relaunches.

#### stateRoot

> `readonly` **stateRoot**: `string`

Test-only application data root.

`null`
