---
target: /api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/
locale: ja
title: afterLoad はいつ呼び出されますか？
---

`afterLoad()` は、現在のドキュメントから必要な要素を探し、状態を整えるためのフックです。動画プレーヤーの準備完了や、SPA のすべてのルート変更を通知するイベントではありません。

```mermaid
flowchart TD
  A["load()"] --> B["beforeLoad() の完了を待つ"]
  B --> C["page があればリスナーを登録"]
  C --> D["viewer.loadURL(url)"]
  D --> E["dom-ready / did-finish-load"]
  E --> F["各イベントで afterLoad()"]
  D --> G["ナビゲーションの Promise が成功"]
  G --> H["page があれば afterLoad() を追加で呼ぶ"]
```

一度のナビゲーションでも複数回呼び出される可能性があります。既存の DOM 要素を再利用し、イベントリスナーを重複登録しないでください。イベントのコールバックとナビゲーション完了は互いの終了を待たないため、図の二つの分岐に固定の実行順序があると考えないでください。

`beforeLoad()` はナビゲーション前に完了を待つ準備段階です。注入処理や解除可能な登録をここで準備します。拒否された場合、ナビゲーションは開始されません。`loadURL()` の `ERR_ABORTED` は最後のフック呼び出しを省略しますが、ページイベントによるフックはすでに実行されている可能性があります。その他のナビゲーションエラーは呼び出し元へ伝播します。

この基底クラスは `context.page` がない場合、`afterLoad()` を呼び出しません。まず `script-injection` 権限とページパイプラインを確認してください。詳しい有効化・繰り返し・後処理については [Provider とページのライフサイクル（英語本文）](/docs/staging/3.0.0/app/BundleAuthoring/Lifecycle/?lang=ja)を参照してください。
