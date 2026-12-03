---
title: "LoggingManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns logging session, source preferences and pending picker tokens; functional modules perform I/O and event wiring."
displayPath: "Main/Manager/LoggingManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/LoggingManager/classes/LoggingManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/LoggingManager.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L52)

Owns logging session, source preferences and pending picker tokens; functional modules perform I/O and event wiring.

## Constructors

### Constructor

> **new LoggingManager**(): `LoggingManager`

#### Returns

`LoggingManager`

## Properties

### deviceId

> `private` `readonly` **deviceId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L58)

The persistent readable installation ID value.

### enabledSourceIds?

> `private` `optional` **enabledSourceIds?**: `ReadonlySet`\<`string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>ReadonlySet&lt;string&gt;</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L69)

Source IDs enabled for file logging; undefined means every source.

***

### initialized

> `private` **initialized**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L54)

The initialized value.

***

### logFileName

> `private` `readonly` **logFileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L65)

The active session log file name value.

***

### metadata

> `private` `readonly` **metadata**: [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/"><code>ApplicationLogMetadata</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:60](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L60)

The trusted session metadata value.

***

### pendingImports

> `private` `readonly` **pendingImports**: `Map`\<`string`, [`PendingLogImport`](/api/staging/3.0.0/app/Main/Functional/Logging/LogTypes/interfaces/PendingLogImport/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Logging/LogTypes/interfaces/PendingLogImport/"><code>Map&lt;string, PendingLogImport&gt;</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L67)

The pending native import selections keyed by opaque token.

***

### repository

> `private` `readonly` **repository**: [`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/"><code>LogRepositoryState</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L71)

Filesystem root and parsed-document cache for this session.

***

### sessionId

> `private` `readonly` **sessionId**: `` `${string}-${string}-${string}-${string}-${string}` ``
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>${string}-${string}-${string}-${string}-${string}</code></a></span>

Defined in: [src/Main/Manager/LoggingManager.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L56)

The session ID value.

## Accessors

### updaterLogger

#### Get Signature

> **get** **updaterLogger**(): `LogFunctions`

Defined in: [src/Main/Manager/LoggingManager.ts:96](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L96)

Returns the updater logger.

##### Returns

`LogFunctions`

## Methods

### attachRenderer()

> **attachRenderer**(`webContents`, `source`, `includeMessage?`, `location?`): () => `void`

Defined in: [src/Main/Manager/LoggingManager.ts:204](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L204)

Connects renderer diagnostics and returns an explicit, idempotent unsubscription callback.

#### Parameters

##### webContents

`WebContents`

##### source

`"application"` \| `"externalApps"` \| `"electron"` \| `"updates"` \| `"bundleDevelopment"` \| `"windowManager"` \| `"ipcManager"` \| `"pictureInPicture"` \| `"rendererViewer"` \| `"rendererOverlay"` \| `"rendererVideo"` \| `"rendererPictureInPicture"` \| `"rendererSite"`

##### includeMessage?

(`message`) => `boolean`

##### location?

`string`

#### Returns

() => `void`

***

### cancelImport()

> **cancelImport**(`token`): `void`

Defined in: [src/Main/Manager/LoggingManager.ts:181](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L181)

Cancels and forgets one staged external import.

#### Parameters

##### token

`string`

#### Returns

`void`

***

### configure()

> **configure**(`level`, `sources`): `void`

Defined in: [src/Main/Manager/LoggingManager.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L100)

Updates dynamic file-source filtering and the preference/environment severity threshold.

#### Parameters

##### level

[`LogLevelPreference`](/api/staging/3.0.0/app/Common/IPC/type-aliases/LogLevelPreference/)

##### sources

[`LogSourcePreference`](/api/staging/3.0.0/app/Common/IPC/type-aliases/LogSourcePreference/)

#### Returns

`void`

***

### deleteFiles()

> **deleteFiles**(`references`): `Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

Defined in: [src/Main/Manager/LoggingManager.ts:153](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L153)

Deletes selected inactive logs and removes resulting empty external groups.

#### Parameters

##### references

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

#### Returns

`Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

***

### exportFiles()

> **exportFiles**(`references`, `locale?`): `Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

Defined in: [src/Main/Manager/LoggingManager.ts:140](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L140)

Exports selected validated logs through the native save dialog.

#### Parameters

##### references

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

##### locale?

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/) = `'system'`

#### Returns

`Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

***

### finish()

> **finish**(): `void`

Defined in: [src/Main/Manager/LoggingManager.ts:219](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L219)

Performs the finish operation.

#### Returns

`void`

***

### getLogFilePath()

> **getLogFilePath**(): `string`

Defined in: [src/Main/Manager/LoggingManager.ts:106](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L106)

Returns the log file path.

#### Returns

`string`

***

### getLogger()

> **getLogger**(`source`, `location?`): `LogFunctions`

Defined in: [src/Main/Manager/LoggingManager.ts:92](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L92)

Returns a scoped source logger; location is normalized by the transport module.

#### Parameters

##### source

`"application"` \| `"externalApps"` \| `"electron"` \| `"updates"` \| `"bundleDevelopment"` \| `"windowManager"` \| `"ipcManager"` \| `"pictureInPicture"` \| `"rendererViewer"` \| `"rendererOverlay"` \| `"rendererVideo"` \| `"rendererPictureInPicture"` \| `"rendererSite"`

##### location?

`string`

#### Returns

`LogFunctions`

***

### getMetadata()

> **getMetadata**(): [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)

Defined in: [src/Main/Manager/LoggingManager.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L76)

Returns trusted current-session metadata without reading a log file.

#### Returns

[`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)

***

### importFiles()

> **importFiles**(`token`, `alias`): `Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

Defined in: [src/Main/Manager/LoggingManager.ts:185](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L185)

Consumes a picker token once before handing its trusted paths to the import pipeline.

#### Parameters

##### token

`string`

##### alias

`string`

#### Returns

`Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

***

### initialize()

> **initialize**(): `void`

Defined in: [src/Main/Manager/LoggingManager.ts:80](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L80)

Initializes the process transport once and records successful setup.

#### Returns

`void`

***

### listFiles()

> **listFiles**(`repository`, `groupId?`): `Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>

Defined in: [src/Main/Manager/LoggingManager.ts:118](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L118)

Lists summaries for an application repository or one validated external group.

#### Parameters

##### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

##### groupId?

`string`

#### Returns

`Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>

***

### listGroups()

> **listGroups**(): `Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>

Defined in: [src/Main/Manager/LoggingManager.ts:114](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L114)

Lists validated external groups without parsing their log contents.

#### Returns

`Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>

***

### openDirectory()

> **openDirectory**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/LoggingManager.ts:110](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L110)

Opens the application log repository in the OS file browser.

#### Returns

`Promise`\<`void`\>

***

### openRepositoryDirectory()

> **openRepositoryDirectory**(`repository`, `groupId?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/LoggingManager.ts:133](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L133)

Opens a validated repository/group in the OS file browser.

#### Parameters

##### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

##### groupId?

`string`

#### Returns

`Promise`\<`void`\>

***

### readFile()

> **readFile**(`repository`, `fileName`, `groupId?`): `Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

Defined in: [src/Main/Manager/LoggingManager.ts:125](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L125)

Reads one validated file; repeated reads reuse the repository's fingerprinted document.

#### Parameters

##### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

##### fileName

`string`

##### groupId?

`string`

#### Returns

`Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

***

### removeExpiredPendingImports()

> `private` **removeExpiredPendingImports**(): `void`

Defined in: [src/Main/Manager/LoggingManager.ts:196](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L196)

Removes expired native file-picker tokens.

#### Returns

`void`

***

### selectImportFiles()

> **selectImportFiles**(`locale?`): `Promise`\<[`ApplicationLogImportSelection`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportSelection/)\>

Defined in: [src/Main/Manager/LoggingManager.ts:159](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/LoggingManager.ts#L159)

Opens the native picker and stages a bounded external import.

#### Parameters

##### locale?

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/) = `'system'`

#### Returns

`Promise`\<[`ApplicationLogImportSelection`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportSelection/)\>
