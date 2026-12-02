---
title: "ExternalAppPresentation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Presentation-only identity supplied by bundled metadata or a Main-validated public descriptor."
displayPath: "Renderer/View/ExternalApps/ExternalAppSetupPanel"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/ExternalApps/ExternalAppSetupPanel/interfaces/ExternalAppPresentation.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx:7](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx#L7)

Presentation-only identity supplied by bundled metadata or a Main-validated public descriptor.

## Properties

### image?

> `readonly` `optional` **image?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx#L11)

Bundled artwork or a Main-normalized data URL; this view never fetches remote images.

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx#L9)

Display name; never used to resolve or launch an executable.
