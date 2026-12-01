---
title: "PreferenceTabsProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/PreferenceTabs.tsx:23"
displayPath: "Renderer/View/Preference/PreferenceTabs/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/PreferenceTabs/InternalDeclarations/type-aliases/PreferenceTabsProps.md"
symbolKind: "Type Alias"
---
> **PreferenceTabsProps** = `Pick`\<`ReturnType`\<*typeof* [`usePreferenceState`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceState/functions/usePreferenceState/)\>, `"messages"` \| `"logViewerMessages"` \| `"resolvedLocale"` \| `"setBundleTabActivation"` \| `"dataActionId"` \| `"displays"` \| `"graphicsRestartRequest"` \| `"saving"` \| `"setMenuOrderEditorOpen"` \| `"runtimeBundles"` \| `"bundles"` \| `"bundleTabActivation"` \| `"installingBundle"` \| `"bundleActionId"` \| `"bundleNotice"` \| `"developmentActionId"` \| `"developmentState"` \| `"developmentNotice"` \| `"appInfo"` \| `"checkingUpdates"` \| `"developerYouTubeStatus"` \| `"updateCheckResult"` \| `"setLogViewerOpen"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePreferenceDraft`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceDraft/functions/usePreferenceDraft/)\>, `"hasChanges"` \| `"save"` \| `"updateDraft"` \| `"checkForUpdates"` \| `"openApplicationLink"`\> & `Pick`\<[`PreferenceViewProps`](/api/staging/3.0.0/app/Renderer/View/Preference/Types/interfaces/PreferenceViewProps/), `"sites"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePreferenceDataActions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceDataActions/functions/usePreferenceDataActions/)\>, `"clearApplicationCache"` \| `"resetApplication"` \| `"clearAllBrowserProfiles"` \| `"clearIsolatedSiteData"` \| `"clearBrowserProfileData"`\> & `Pick`\<`ReturnType`\<*typeof* [`useGraphicsModeChange`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useGraphicsModeChange/functions/useGraphicsModeChange/)\>, `"requestGraphicsModeChange"`\> & `Pick`\<`ReturnType`\<*typeof* [`useShortcutItems`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useShortcutItems/functions/useShortcutItems/)\>, `"duplicateShortcutIds"` \| `"categoryShortcutItems"` \| `"providerShortcutItems"` \| `"videoShortcutItems"` \| `"shortFormVideoShortcutItems"` \| `"appShortcutItems"` \| `"siteShortcutItems"`\> & `Pick`\<`ReturnType`\<*typeof* [`useShortcutOverrides`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useShortcutOverrides/functions/useShortcutOverrides/)\>, `"updateShortcut"`\> & `Pick`\<`ReturnType`\<*typeof* [`useBundleActions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useBundleActions/functions/useBundleActions/)\>, `"installBundle"` \| `"removeBundle"` \| `"updateBundle"`\> & `Pick`\<`ReturnType`\<*typeof* [`useDevelopmentActions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useDevelopmentActions/functions/useDevelopmentActions/)\>, `"attachDevelopmentProject"` \| `"copyVsCodeConfiguration"` \| `"detachDevelopmentProject"` \| `"rebuildDevelopmentProject"` \| `"setDevelopmentHotReload"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePreferenceApplicationActions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceApplicationActions/functions/usePreferenceApplicationActions/)\>, `"openDevTools"` \| `"openLogDirectory"`\> & `object`

Defined in: [src/Renderer/View/Preference/PreferenceTabs.tsx:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/PreferenceTabs.tsx#L23)

Inputs for the PreferenceTabs section.

## Type Declaration

### draftPreferences

> `readonly` **draftPreferences**: `NonNullable`\<`ReturnType`\<*typeof* [`usePreferenceState`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceState/functions/usePreferenceState/)\>\[`"draftPreferences"`\]\>

The draftPreferences value for this section.

### siteOptions

> `readonly` **siteOptions**: `object`[]

The siteOptions value for this section.
