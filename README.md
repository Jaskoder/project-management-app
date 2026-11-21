# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

```
project-management-app
├─ .oxlintrc.json
├─ index.html
├─ package-lock.json
├─ package.json
├─ public
│  ├─ favicon.svg
│  └─ icons.svg
├─ README.md
├─ src
│  ├─ App.tsx
│  ├─ assets
│  │  ├─ hero.png
│  │  ├─ react.svg
│  │  └─ vite.svg
│  ├─ components
│  │  ├─ form.tsx
│  │  ├─ protected.tsx
│  │  └─ uis
│  │     ├─ button.tsx
│  │     ├─ gradientbg.tsx
│  │     ├─ grid.tsx
│  │     ├─ input.tsx
│  │     ├─ list.tsx
│  │     ├─ selector.tsx
│  │     └─ textarea.tsx
│  ├─ hooks
│  │  └─ auth.tsx
│  ├─ index.css
│  ├─ main.tsx
│  ├─ pages
│  │  ├─ app
│  │  │  ├─ components
│  │  │  │  ├─ layout.tsx
│  │  │  │  └─ sidebar.tsx
│  │  │  ├─ index.tsx
│  │  │  └─ store
│  │  │     └─ sidebar.store.ts
│  │  ├─ auth
│  │  │  ├─ components
│  │  │  │  └─ authheader.tsx
│  │  │  ├─ config
│  │  │  │  ├─ signin.config.ts
│  │  │  │  └─ signup.config.ts
│  │  │  ├─ hooks
│  │  │  │  └─ hook.ts
│  │  │  ├─ index.tsx
│  │  │  ├─ layout
│  │  │  │  └─ layout.tsx
│  │  │  ├─ schema
│  │  │  │  ├─ signin.schema.ts
│  │  │  │  └─ signup.schema.ts
│  │  │  ├─ signin
│  │  │  │  └─ page.tsx
│  │  │  └─ signup
│  │  │     └─ page.tsx
│  │  ├─ homepage
│  │  │  ├─ components
│  │  │  │  └─ hero.illustration.tsx
│  │  │  ├─ config
│  │  │  │  └─ homepage.config.ts
│  │  │  ├─ index.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ sections
│  │  │  │  ├─ features.section.tsx
│  │  │  │  ├─ footer.section.tsx
│  │  │  │  └─ hero.section.tsx
│  │  │  └─ utils
│  │  │     └─ index.tsx
│  │  └─ notfound
│  │     └─ notfound.jsx
│  ├─ supabase
│  │  ├─ auto_create.sql
│  │  ├─ script.sql
│  │  └─ supabase.js
│  └─ vite-env.d.ts
├─ tsconfig.json
└─ vite.config.ts

```