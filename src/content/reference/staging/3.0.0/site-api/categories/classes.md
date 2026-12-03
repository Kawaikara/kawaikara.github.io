---
title: "Classes"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Classes area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/classes"
section: "site-api"
sourceRef: "549a353"
sourcePath: "categories/classes.md"
symbolKind: "Reference"
---
## Classes

- [AbstractPlugin](/api/staging/3.0.0/site-api/Plugin/classes/AbstractPlugin/) — Base class for an optional feature attached to an active Provider. Kawaikara constructs the Plugin with a scoped context, invokes activate(), and revokes its authority before cleanup on disable or Provider retirement.
- [AbstractProvider](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/) — Owns one active site integration. Kawaikara supplies its context, applies initial settings, calls load(), and calls unload() when retiring the instance. Override policies rather than manipulating Electron windows.
- [AbstractUrlProvider](/api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/) — Standard URL-backed Provider lifecycle with application-owned page hooks.
- [DisposableStore](/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/) — Owns a set of disposable resources. clear() releases current entries while allowing reuse; dispose() permanently closes the store and makes later additions dispose immediately.
