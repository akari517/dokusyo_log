src
└──── app
    │    ├──routes
    │    │      ├──index.tsx
    │    │
    │    ├── store
    │    ├──  styles
    │    │      ├── index.css //全体の読み込み口
    │    │      ├── variables.css //色やフォントサイズなど共通の値@theme
    │    │      └── global.css // body の文字色、背景など、全体の基本スタイル@layer base や @utility
    │    ├──　main.tsx
    │    ├──　App.tsx
    │    └── entrypoint
    ├── pages
    │   ├── page-add
    │   │    ├──  ui
    │   │    ├──  api
    │   │
    │   ├── page-bookshelf
    │   │    ├──  ui
    │   │    │     └── BookshelfPage.tsx
    │   │    ├──  api
    │   │ 
    │   ├── page-note-viewing
    │   │    ├──  ui
    │   │    │     └── NoteViewingPage.tsx
    │   │    ├──  api
    │   
    │
    ├── widgets//画面の中のまとまった部品 例：本棚の表紙の一覧
    │   └── login-dialog
    │       ├── ui
    │       │    └── LoginDialog.tsx
    │       └── index.ts
    ├── features//ユーザーが「何かをする」機能　例：投稿をするとか
    │   ├──create-post
    │   └── delete-post
    │
    ├── entities//ビジネスドメインにおける「データモデル（名詞で表される対象）」と、それを表現する最小限のUIやロジックを置くらしい
    │   ├── post
    │   │    ├──  model
    │   │    ├──  api
    │   │    ├──  ui
    │   │    ├──  index.ts
    │   │
    │   ├── book
    │   │    ├──  model
    │   │    │      ├── types.ts //bookの中にあるtypesだからbookの型ってわかるからBooktypesじゃなくていいらしい（確かに）
    │   │    ├──  api
    │   │    ├──  ui
    │   │    ├──  index.ts
    │   │ 
    │   ├── note
    │   │    ├──  model
    │   │    │      ├── types.ts 
    │   │    ├──  api
    │   │    ├──  ui
    │   │    ├──  index.ts
    │    
    └── shared
        ├── api
        │    └── endpoints
        ├── ui
        ├── lib
        └── config