---
title: "KawaikaraRendererApi"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the Kawaikara renderer API contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/KawaikaraRendererApi.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1214](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1214)

Describes the Kawaikara renderer API contract.

## Properties

### appDistribution

> `readonly` **appDistribution**: [`ExternalAppDistributionApi`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistributionApi/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistributionApi/"><code>ExternalAppDistributionApi</code></a></span>

Defined in: [src/Common/IPC.ts:1216](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1216)

Public distribution metadata; separate from registration and permissions.

### application

> **application**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1244](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1244)

The application value.

#### cancelLogImport()

> **cancelLogImport**(`token`): `Promise`\<`void`\>

Cancels and forgets a staged external log import.

##### Parameters

###### token

`string`

##### Returns

`Promise`\<`void`\>

#### checkForUpdates()

> **checkForUpdates**(): `Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

Performs the check for updates operation.

##### Returns

`Promise`\<[`ApplicationUpdateCheckResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateCheckResult/)\>

#### copyText()

> **copyText**(`value`): `Promise`\<`void`\>

Copies the text.

##### Parameters

###### value

`string`

##### Returns

`Promise`\<`void`\>

#### deleteLogFiles()

> **deleteLogFiles**(`files`): `Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

Deletes selected inactive logs.

##### Parameters

###### files

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

##### Returns

`Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

#### downloadUpdate()

> **downloadUpdate**(): `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

Performs the download update operation.

##### Returns

`Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)\>

#### exitFullScreen()

> **exitFullScreen**(): `Promise`\<`void`\>

Performs the exit full screen operation.

##### Returns

`Promise`\<`void`\>

#### exportLogFiles()

> **exportLogFiles**(`files`): `Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

Exports selected logs as one verified Kawai log archive.

##### Parameters

###### files

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

##### Returns

`Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

#### externalApps()

> **externalApps**(`operation`, `id?`, `grants?`): `Promise`\<[`ExternalAppSettingsState`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppSettingsState/)\>

Reviews and revokes external app registrations; never returns resource values.

##### Parameters

###### operation

`"deny"` \| `"automatic"` \| `"status"` \| `"approve-choices"` \| `"approve"` \| `"revoke"` \| `"allow-always"` \| `"configure"` \| `"connect"` \| `"launch"`

###### id?

`string`

###### grants?

`Readonly`\<`Record`\<`string`, `"deny"` \| `"once"` \| `"always"`\>\> \| [`ExternalAppProviderGrant`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProviderGrant/) \| readonly `string`[]

##### Returns

`Promise`\<[`ExternalAppSettingsState`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppSettingsState/)\>

#### getInfo()

> **getInfo**(): `Promise`\<[`ApplicationInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationInfo/)\>

Returns the info.

##### Returns

`Promise`\<[`ApplicationInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationInfo/)\>

#### getMessages()

> **getMessages**(`locale?`): `Promise`\<[`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/)\>

Returns the messages.

##### Parameters

###### locale?

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`RendererMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/RendererMessages/)\>

#### getUpdateState()

> **getUpdateState**(): `Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`\>

Returns the update state.

##### Returns

`Promise`\<[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/) \| `undefined`\>

#### importLogFiles()

> **importLogFiles**(`token`, `alias`): `Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

Imports staged Kawaikara logs into a new external group.

##### Parameters

###### token

`string`

###### alias

`string`

##### Returns

`Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

#### installUpdate()

> **installUpdate**(): `Promise`\<`void`\>

Installs the update.

##### Returns

`Promise`\<`void`\>

#### isFullScreen()

> **isFullScreen**(): `Promise`\<`boolean`\>

Determines whether the full screen condition applies.

##### Returns

`Promise`\<`boolean`\>

#### listDisplays()

> **listDisplays**(): `Promise`\<[`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]\>

Lists the displays.

##### Returns

`Promise`\<[`DisplayInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/DisplayInfo/)[]\>

#### listLogFiles()

> **listLogFiles**(`repository`, `groupId?`): `Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>

Lists the application log files.

##### Parameters

###### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

###### groupId?

`string`

##### Returns

`Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>

#### listLogGroups()

> **listLogGroups**(): `Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>

Lists the external log import groups.

##### Returns

`Promise`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>

#### onUpdateStateChanged()

> **onUpdateStateChanged**(`handler`): () => `void`

Handles the update state changed.

##### Parameters

###### handler

(`state`) => `void`

##### Returns

() => `void`

#### openDefaultVideoAppSettings()

> **openDefaultVideoAppSettings**(`locale`): `Promise`\<`void`\>

Main chooses a fixed OS settings URI for the installed channel.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<`void`\>

#### openDevTools()

> **openDevTools**(`mode`): `Promise`\<`void`\>

Opens the dev tools.

##### Parameters

###### mode

[`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)

##### Returns

`Promise`\<`void`\>

#### openLogDirectory()

> **openLogDirectory**(): `Promise`\<`void`\>

Opens the log directory.

##### Returns

`Promise`\<`void`\>

#### openLogRepositoryDirectory()

> **openLogRepositoryDirectory**(`repository`, `groupId?`): `Promise`\<`void`\>

Opens one repository or external group directory.

##### Parameters

###### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

###### groupId?

`string`

##### Returns

`Promise`\<`void`\>

#### readLogFile()

> **readLogFile**(`repository`, `fileName`, `groupId?`): `Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

Reads and parses an application log file.

##### Parameters

###### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

###### fileName

`string`

###### groupId?

`string`

##### Returns

`Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

#### selectLogImportFiles()

> **selectLogImportFiles**(): `Promise`\<[`ApplicationLogImportSelection`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportSelection/)\>

Opens the native picker and stages selected external logs.

##### Returns

`Promise`\<[`ApplicationLogImportSelection`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportSelection/)\>

#### webExtensionConnection()

> **webExtensionConnection**(`operation`, `requestId?`): `Promise`\<\{ `approval?`: \{ `detail`: `string`; `id`: `string`; \}; `browsers?`: `object`[]; `client`: `string`; `connected`: `boolean`; `connections?`: `object`[]; `extension?`: \{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \}; `useDevelopment`: `boolean`; \}\>

Trusted browser pairing, consent and connection management.

##### Parameters

###### operation

`"deny"` \| `"status"` \| `"approve"` \| `"revoke"` \| `"connect"` \| `"copy"` \| `"development-on"` \| `"development-off"` \| `"browsers"` \| `"connect-browser"` \| `"connect-custom"` \| `"connect-development"` \| `"connect-development-custom"` \| `"connect-development-browser"` \| `"revoke-client"`

###### requestId?

`string`

##### Returns

`Promise`\<\{ `approval?`: \{ `detail`: `string`; `id`: `string`; \}; `browsers?`: `object`[]; `client`: `string`; `connected`: `boolean`; `connections?`: `object`[]; `extension?`: \{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \}; `useDevelopment`: `boolean`; \}\>

***

### bundles

> **bundles**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1426](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1426)

The bundles value.

#### install()

> **install**(`locale`): `Promise`\<[`BundleInstallResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleInstallResult/)\>

Installs the operation.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`BundleInstallResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleInstallResult/)\>

#### list()

> **list**(): `Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]\>

Lists the operation.

##### Returns

`Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]\>

#### remove()

> **remove**(`id`, `locale`): `Promise`\<[`BundleRemoveResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleRemoveResult/)\>

Removes the operation.

##### Parameters

###### id

`string`

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`BundleRemoveResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleRemoveResult/)\>

#### runtime()

> **runtime**(): `Promise`\<[`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]\>

Performs the runtime operation.

##### Returns

`Promise`\<[`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]\>

#### update()

> **update**(`id`, `locale`): `Promise`\<[`BundleUpdateResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleUpdateResult/)\>

Updates the operation.

##### Parameters

###### id

`string`

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`BundleUpdateResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleUpdateResult/)\>

***

### data

> **data**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1530](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1530)

The data value.

#### changeLocation()

> **changeLocation**(`path`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Confirms the next-launch path without migrating the old profile.

##### Parameters

###### path

`string`

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### clearAllBrowserProfiles()

> **clearAllBrowserProfiles**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Clears the all browser profiles.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### clearApplicationCache()

> **clearApplicationCache**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Clears the application cache.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### clearBrowserProfile()

> **clearBrowserProfile**(`profileId`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Clears the browser profile.

##### Parameters

###### profileId

`string`

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### clearIsolatedSite()

> **clearIsolatedSite**(`siteId`, `locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Clears the isolated site.

##### Parameters

###### siteId

`string`

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### resetApplication()

> **resetApplication**(`locale`): `Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

Resets the application.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`ApplicationDataActionResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationDataActionResult/)\>

#### selectLocation()

> **selectLocation**(`locale`): `Promise`\<`string` \| `undefined`\>

Opens a native folder picker; cancellation leaves the draft unchanged.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<`string` \| `undefined`\>

***

### development

> **development**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1439](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1439)

The development value.

#### attach()

> **attach**(`locale`): `Promise`\<[`DevelopmentBundleAttachResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleAttachResult/)\>

Attaches the operation.

##### Parameters

###### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

##### Returns

`Promise`\<[`DevelopmentBundleAttachResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevelopmentBundleAttachResult/)\>

#### detach()

> **detach**(`projectId`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Detaches the operation.

##### Parameters

###### projectId

`string`

##### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

#### getState()

> **getState**(): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Returns the state.

##### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

#### getVsCodeConfiguration()

> **getVsCodeConfiguration**(): `Promise`\<`string`\>

Returns the vs code configuration.

##### Returns

`Promise`\<`string`\>

#### onStateChanged()

> **onStateChanged**(`handler`): () => `void`

Handles the state changed.

##### Parameters

###### handler

(`state`) => `void`

##### Returns

() => `void`

#### rebuild()

> **rebuild**(`projectId`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Performs the rebuild operation.

##### Parameters

###### projectId

`string`

##### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

#### setHotReload()

> **setHotReload**(`projectId`, `enabled`): `Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

Sets the hot reload.

##### Parameters

###### projectId

`string`

###### enabled

`boolean`

##### Returns

`Promise`\<[`DevelopmentState`](/api/staging/3.0.0/app/Common/IPC/interfaces/DevelopmentState/)\>

***

### logViewer

> **logViewer**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1226](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1226)

Moves one retained log viewer between native hosts.

#### command()

> **command**(`command`): `Promise`\<[`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)\>

Executes a presentation command and returns the actual resulting state.

##### Parameters

###### command

[`LogViewerCommand`](/api/staging/3.0.0/app/Common/LogViewer/type-aliases/LogViewerCommand/)

##### Returns

`Promise`\<[`LogViewerHostState`](/api/staging/3.0.0/app/Common/LogViewer/interfaces/LogViewerHostState/)\>

#### onRequestClose()

> **onRequestClose**(`handler`): () => `void`

Observes native close requests.

##### Parameters

###### handler

() => `void`

##### Returns

() => `void`

#### onStateChanged()

> **onStateChanged**(`handler`): () => `void`

Observes host, locale, and theme changes.

##### Parameters

###### handler

(`state`) => `void`

##### Returns

() => `void`

***

### media

> **media**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1507](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1507)

The media value.

#### onPictureInPictureChanged()

> **onPictureInPictureChanged**(`handler`): () => `void`

Handles the picture in picture changed.

##### Parameters

###### handler

(`result`) => `void`

##### Returns

() => `void`

#### toggleGamePictureInPicture()

> **toggleGamePictureInPicture**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Toggles the game picture in picture.

##### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

#### togglePictureInPicture()

> **togglePictureInPicture**(): `Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

Toggles the picture in picture.

##### Returns

`Promise`\<[`PictureInPictureResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/PictureInPictureResult/)\>

***

### overlay

> **overlay**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1478](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1478)

The overlay value.

#### close()

> **close**(`expectedView?`): `Promise`\<`void`\>

Closes the overlay only if its view still matches an optional completion guard.

##### Parameters

###### expectedView?

[`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)

##### Returns

`Promise`\<`void`\>

#### onHidden()

> **onHidden**(`handler`): () => `void`

Handles the hidden.

##### Parameters

###### handler

() => `void`

##### Returns

() => `void`

#### onRequestClose()

> **onRequestClose**(`handler`): () => `void`

Handles the request close.

##### Parameters

###### handler

(`reason?`) => `void`

##### Returns

() => `void`

#### onShowExternalApp()

> **onShowExternalApp**(`handler`): () => `void`

Receives Main-owned external application setup requests.

##### Parameters

###### handler

(`request`) => `void`

##### Returns

() => `void`

#### onShowExternalAppApproval()

> **onShowExternalAppApproval**(`handler`): () => `void`

Receives Main-owned requests to show standalone app permission consent.

##### Parameters

###### handler

() => `void`

##### Returns

() => `void`

#### onShowMenu()

> **onShowMenu**(`handler`): () => `void`

Handles the show menu.

##### Parameters

###### handler

() => `void`

##### Returns

() => `void`

#### onShowPreferences()

> **onShowPreferences**(`handler`): () => `void`

Handles the show preferences.

##### Parameters

###### handler

() => `void`

##### Returns

() => `void`

#### onShowUpdate()

> **onShowUpdate**(`handler`): () => `void`

Handles the show update.

##### Parameters

###### handler

(`state`) => `void`

##### Returns

() => `void`

#### setView()

> **setView**(`view`): `Promise`\<`void`\>

Sets the view.

##### Parameters

###### view

[`OverlayView`](/api/staging/3.0.0/app/Common/IPC/type-aliases/OverlayView/)

##### Returns

`Promise`\<`void`\>

***

### preferences

> **preferences**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1518](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1518)

The preferences value.

#### get()

> **get**(): `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>

Returns the operation.

##### Returns

`Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>

#### previewTheme()

> **previewTheme**(`theme`): `Promise`\<`void`\>

Performs the preview theme operation.

##### Parameters

###### theme

[`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)

##### Returns

`Promise`\<`void`\>

#### update()

> **update**(`patch`, `options?`): `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>

Updates the operation.

##### Parameters

###### patch

[`PreferencePatch`](/api/staging/3.0.0/app/Common/IPC/type-aliases/PreferencePatch/)

###### options?

[`PreferenceUpdateOptions`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceUpdateOptions/)

##### Returns

`Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>

***

### providerActions

> `readonly` **providerActions**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1218](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1218)

Trusted overlay access to the existing companion actions and permission checks.

#### request()

> **request**(`url`, `providerId`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Retries an action using its Main-resolved Provider identity.

##### Parameters

###### url

`string`

###### providerId

`string`

##### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

***

### sites

> **sites**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1459](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1459)

The sites value.

#### currentAddress()

> **currentAddress**(): `Promise`\<`string`\>

Performs the current address operation.

##### Returns

`Promise`\<`string`\>

#### goBack()

> **goBack**(): `Promise`\<`boolean`\>

Performs the go back operation.

##### Returns

`Promise`\<`boolean`\>

#### goForward()

> **goForward**(): `Promise`\<`boolean`\>

Performs the go forward operation.

##### Returns

`Promise`\<`boolean`\>

#### list()

> **list**(): `Promise`\<[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]\>

Lists the operation.

##### Returns

`Promise`\<[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]\>

#### navigationState()

> **navigationState**(): `Promise`\<[`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)\>

Returns the active site's bounded navigation state.

##### Returns

`Promise`\<[`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)\>

#### open()

> **open**(`id`): `Promise`\<`void`\>

Opens the operation.

##### Parameters

###### id

`string`

##### Returns

`Promise`\<`void`\>

#### openAddress()

> **openAddress**(`value`): `Promise`\<[`SiteAddressOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/SiteAddressOpenResult/)\>

Opens the address.

##### Parameters

###### value

`string`

##### Returns

`Promise`\<[`SiteAddressOpenResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/SiteAddressOpenResult/)\>

***

### social

> **social**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Common/IPC.ts:1237](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1237)

View-facing social actions routed through Main's SocialManager.

#### getDeveloperYouTubeStatus()

> **getDeveloperYouTubeStatus**(): `Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>

Shares the app-wide cached developer channel status.

##### Returns

`Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>

#### openLink()

> **openLink**(`id`): `Promise`\<`void`\>

Opens a fixed project/community destination.

##### Parameters

###### id

[`ApplicationLinkId`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLinkId/)

##### Returns

`Promise`\<`void`\>

***

### videoLibrary

> **videoLibrary**: [`VideoLibraryApi`](/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryApi/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/VideoLibraryApi/"><code>VideoLibraryApi</code></a></span>

Defined in: [src/Common/IPC.ts:1476](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1476)

The video library value.
