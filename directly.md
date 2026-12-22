src
└──── app
    │    ├──routes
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
    │
    │ 
    ├── widgets
    │   └── login-dialog
    │       ├── ui
    │       │    └── LoginDialog.tsx
    │       └── index.ts
    ├── features
    │   ├──create-post
    │   └── delete-post
    │
    ├── entities
    │   └── post
    │       ├── model
    │       ├── api
    │       ├── ui
    │       └── index.ts
    │ 
    └── shared
        ├── api
        │    └── endpoints
        ├── ui
        ├── lib
        └── config