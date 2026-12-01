---
title: "connectionPageScript"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/ExternalApps/ConnectionPage.ts:60"
displayPath: "Main/Functional/ExternalApps/ConnectionPage"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/ExternalApps/ConnectionPage/variables/connectionPageScript.md"
symbolKind: "Variable"
---
> `const` **connectionPageScript**: `"const mode=document.getElementById('connection-mode');const development=location.hash.endsWith(':development');mode.textContent=development?mode.dataset.development:mode.dataset.production;document.querySelectorAll('[data-development-only]').forEach(node=>node.hidden=!development);document.querySelectorAll('[data-production-only]').forEach(node=>node.hidden=development);setTimeout(()=>{const node=document.getElementById('connection-status');if(node&&!node.dataset.adapter){node.textContent=document.querySelector('#installation p').textContent;document.getElementById('installation').hidden=false;}},10000);"`

Defined in: [src/Main/Functional/ExternalApps/ConnectionPage.ts:60](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/ExternalApps/ConnectionPage.ts#L60)

Stores the connection page script value.
