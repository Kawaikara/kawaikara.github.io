---
title: "ShortcutOverridesOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/useShortcutOverrides.ts:11"
displayPath: "Renderer/View/Preference/Hooks/useShortcutOverrides/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/useShortcutOverrides/InternalDeclarations/type-aliases/ShortcutOverridesOptions.md"
symbolKind: "Type Alias"
---
> **ShortcutOverridesOptions** = `Pick`\<`ReturnType`\<*typeof* [`usePreferenceState`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceState/functions/usePreferenceState/)\>, `"draftPreferences"` \| `"setDraftPreferences"` \| `"setError"` \| `"setShortcutConflict"` \| `"shortcutConflict"`\> & `Pick`\<`ReturnType`\<*typeof* [`useShortcutItems`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useShortcutItems/functions/useShortcutItems/)\>, `"allShortcutItems"` \| `"shortcutItemsById"`\> & `Pick`\<`ReturnType`\<*typeof* [`usePreferenceDraft`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceDraft/functions/usePreferenceDraft/)\>, `"updateDraft"`\>

Defined in: [src/Renderer/View/Preference/Hooks/useShortcutOverrides.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/useShortcutOverrides.ts#L11)

Inputs used by useShortcutOverrides.
