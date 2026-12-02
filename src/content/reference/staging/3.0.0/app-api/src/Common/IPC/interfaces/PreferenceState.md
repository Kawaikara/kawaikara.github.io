---
title: "PreferenceState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the preference state contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/PreferenceState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:730](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L730)

Describes the preference state contract.

## Properties

### alwaysOnTop

> `readonly` **alwaysOnTop**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:736](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L736)

Whether the always on top option is enabled.

### appLocale

> `readonly` **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Common/IPC.ts:768](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L768)

The app locale value.

***

### appTheme

> `readonly` **appTheme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Common/IPC.ts:770](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L770)

The app theme value.

***

### appWindow

> `readonly` **appWindow**: [`AppWindowPreference`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowPreference/"><code>AppWindowPreference</code></a></span>

Defined in: [src/Common/IPC.ts:732](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L732)

Startup app size and monitor selection.

***

### appWindowLastPosition?

> `readonly` `optional` **appWindowLastPosition?**: [`AppWindowLastPosition`](/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/AppWindow/interfaces/AppWindowLastPosition/"><code>AppWindowLastPosition</code></a></span>

Defined in: [src/Common/IPC.ts:734](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L734)

Last normal app position, recorded on shutdown.

***

### automaticUpdates

> `readonly` **automaticUpdates**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:752](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L752)

Whether the automatic updates option is enabled.

***

### browserProfiles

> `readonly` **browserProfiles**: readonly [`UserBrowserProfile`](/api/staging/3.0.0/app/Common/IPC/interfaces/UserBrowserProfile/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/UserBrowserProfile/"><code>readonly UserBrowserProfile[]</code></a></span>

Defined in: [src/Common/IPC.ts:784](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L784)

The browser profiles value.

***

### closeMenuOnEscape

> `readonly` **closeMenuOnEscape**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:748](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L748)

Whether the close menu on escape option is enabled.

***

### closeMenuOnOutsideClick

> `readonly` **closeMenuOnOutsideClick**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:750](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L750)

Whether the close menu on outside click option is enabled.

***

### defaultSiteId

> `readonly` **defaultSiteId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:756](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L756)

The default site ID value.

***

### developmentInspectorEnabled

> `readonly` **developmentInspectorEnabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:764](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L764)

Opens the Main-process Node Inspector while development mode is enabled.

***

### developmentInspectorPort

> `readonly` **developmentInspectorPort**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:766](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L766)

Loopback-only Inspector port used by VS Code and compatible debuggers.

***

### developmentMode

> `readonly` **developmentMode**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:762](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L762)

Enables trusted local Bundle projects and the in-app development host.

***

### devToolsMode

> `readonly` **devToolsMode**: [`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/"><code>DevToolsMode</code></a></span>

Defined in: [src/Common/IPC.ts:758](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L758)

The dev tools mode value.

***

### graphicsMode

> `readonly` **graphicsMode**: [`GraphicsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/GraphicsMode/"><code>GraphicsMode</code></a></span>

Defined in: [src/Common/IPC.ts:744](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L744)

Selects native GPU, capture-compatible GPU, or process-wide software rendering.

***

### kawaiShortcutDelaySeconds

> `readonly` **kawaiShortcutDelaySeconds**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:740](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L740)

Time available to choose a site after selecting a menu category.

***

### kawaiShortcutEnabled

> `readonly` **kawaiShortcutEnabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:738](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L738)

Enables two-step category and site numeric navigation in the menu.

***

### kawaiShortcutUnlimitedWait

> `readonly` **kawaiShortcutUnlimitedWait**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:742](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L742)

Keeps site selection active until selection, cancellation, or menu dismissal.

***

### logLevel

> `readonly` **logLevel**: [`LogLevelPreference`](/api/staging/3.0.0/app/Common/IPC/type-aliases/LogLevelPreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/LogLevelPreference/"><code>LogLevelPreference</code></a></span>

Defined in: [src/Common/IPC.ts:802](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L802)

The log level value.

***

### logSources

> `readonly` **logSources**: [`LogSourcePreference`](/api/staging/3.0.0/app/Common/IPC/type-aliases/LogSourcePreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/LogSourcePreference/"><code>LogSourcePreference</code></a></span>

Defined in: [src/Common/IPC.ts:804](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L804)

Registered source IDs written to the log, or every source.

***

### menuCategoryOrder

> `readonly` **menuCategoryOrder**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:790](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L790)

Category ids in the order selected by the user. Unknown ids are ignored.

***

### menuSiteOrder

> `readonly` **menuSiteOrder**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/IPC.ts:792](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L792)

Site ids in the order selected by the user, applied within each category.

***

### openDevToolsAutomatically

> `readonly` **openDevToolsAutomatically**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:760](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L760)

Opens site DevTools at startup and reconnects it when the active site changes.

***

### openMenuOnStartup

> `readonly` **openMenuOnStartup**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:746](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L746)

Whether the open menu on startup option is enabled.

***

### pictureInPicturePlacement

> `readonly` **pictureInPicturePlacement**: [`PictureInPicturePlacementPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference/"><code>PictureInPicturePlacementPreference</code></a></span>

Defined in: [src/Common/IPC.ts:772](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L772)

The picture in picture placement value.

***

### pictureInPicturePortraitSize

> `readonly` **pictureInPicturePortraitSize**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Common/IPC.ts:774](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L774)

The picture in picture portrait size value.

***

### pictureInPictureSize

> `readonly` **pictureInPictureSize**: [`PictureInPictureSizePreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureSizePreference/"><code>PictureInPictureSizePreference</code></a></span>

Defined in: [src/Common/IPC.ts:776](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L776)

The picture in picture size value.

***

### pictureInPictureSubtitleScale

> `readonly` **pictureInPictureSubtitleScale**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:778](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L778)

Shared subtitle multiplier for Provider-managed picture in picture.

***

### ~~pluginLocales~~

> `readonly` **pluginLocales**: `Readonly`\<`Record`\<`string`, [`ScopedLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ScopedLocale/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ScopedLocale/"><code>Readonly&lt;Record&lt;string, ScopedLocale&gt;&gt;</code></a></span>

Defined in: [src/Common/IPC.ts:780](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L780)

#### Deprecated

Locale overrides are cleared when global preferences are saved.

***

### providerSettings

> `readonly` **providerSettings**: `Readonly`\<`Record`\<`string`, [`ProviderSettingRecord`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ProviderSettingRecord/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ProviderSettingRecord/"><code>Readonly&lt;Record&lt;string, ProviderSettingRecord&gt;&gt;</code></a></span>

Defined in: [src/Common/IPC.ts:788](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L788)

App-persisted values, namespaced by Provider id for Bundle extensibility.

***

### shortcuts

> `readonly` **shortcuts**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [src/Common/IPC.ts:806](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L806)

The shortcuts value.

***

### siteBrowserProfiles

> `readonly` **siteBrowserProfiles**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [src/Common/IPC.ts:786](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L786)

Values are "isolated", user:<id>, or plugin:<plugin-id>:<profile-id>.

***

### ~~siteLocales~~

> `readonly` **siteLocales**: `Readonly`\<`Record`\<`string`, [`ScopedLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ScopedLocale/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ScopedLocale/"><code>Readonly&lt;Record&lt;string, ScopedLocale&gt;&gt;</code></a></span>

Defined in: [src/Common/IPC.ts:782](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L782)

#### Deprecated

Locale overrides are cleared when global preferences are saved.

***

### updateChannel

> `readonly` **updateChannel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Common/IPC.ts:754](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L754)

The update channel value.

***

### videoControlsLayout

> `readonly` **videoControlsLayout**: [`VideoControlsLayout`](/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoControlsLayout/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/VideoControlsLayout/"><code>VideoControlsLayout</code></a></span>

Defined in: [src/Common/IPC.ts:798](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L798)

Inline controls reserve space below video; overlay controls float and auto-hide.

***

### videoOverlayHideSeconds

> `readonly` **videoOverlayHideSeconds**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:796](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L796)

Delay before overlay Video controls disappear, expressed in seconds.

***

### videoSeekSeconds

> `readonly` **videoSeekSeconds**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:794](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L794)

Base distance used by the Video view's backward/forward seek shortcuts.

***

### videoVolume

> `readonly` **videoVolume**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:800](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L800)

Last volume selected in the Video view, from 0 through 100.
