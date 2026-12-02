---
title: "ProviderShortcutBindings"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Bindings grouped so composition can preserve action precedence over Provider selection."
displayPath: "Main/Functional/Bundle/Provider/ProviderShortcuts"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderShortcuts/interfaces/ProviderShortcutBindings.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts#L5)

Bindings grouped so composition can preserve action precedence over Provider selection.

## Properties

### actions

> `readonly` **actions**: readonly [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/"><code>readonly ShortcutBinding[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts#L7)

Actions declared by the active Provider.

### selection

> `readonly` **selection**: readonly [`ShortcutBinding`](/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding/"><code>readonly ShortcutBinding[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts:9](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderShortcuts.ts#L9)

Selection shortcuts for all registered Providers.
