# Tree

ASCII folder structure generator that runs 100% in the browser, with no file uploads to a server.

Part of the **Space Tools** ecosystem as a standalone Nuxt 4 layer, integrated into the main project via Git Submodule.

## What the tool does

* Reads the root folder selected by the user directly in the browser (`webkitdirectory`).
* Lets you ignore specific folders and files, saving the list in `localStorage`.
* Displays folders before files in alphabetical order.
* Lets you copy the output or download it as a `.txt` file.
* Supports `pt-BR` and `en-US`, along with the light and dark themes inherited from the parent project.

## Layer structure

```text
tree/
├── nuxt.config.ts              # Layer locale configuration
├── i18n/locales/               # pt-BR and en-US copy
└── app/
    ├── assets/css/tree.css     # Tool color tokens
    ├── composables/
    │   └── useDirectoryTree.ts # All reading, filtering, and tree-generation logic
    ├── layouts/tree.vue        # Base layout with Header, Footer, and favicons
    ├── pages/tree.vue          # Main page, SEO, and composable wiring
    └── components/tree/        # UI (prefixed subfolder to avoid parent collisions)
        ├── Header.vue
        ├── Footer.vue
        └── common/             # Language, theme, home, and GitHub buttons
```

## Parent project dependencies

This layer does not work in isolation because it relies on global resources auto-imported by Space Tools:

* `useLanguageSwitcher()` for switching languages.
* `useThemeToggle()` for toggling light and dark themes.
* `site` (via `useAppConfig()`), custom icons (`my-icon:spacetools-icon`), and the `@nuxt/icon` package with Tabler.
* Base Tailwind CSS v4 setup and global color/theme variables from the parent site (`tree.css` only declares tool-specific tokens).

## Development and publishing

Code lives in this repository, while Cloudflare Pages deployments happen only from the main repository (**Space Tools**).

1. Make your changes inside `layers/tree/` and push commits to this repository as usual. This preserves history without burning build minutes.
2. When a change is ready to ship, update the submodule pointer at the root of the parent project and push to `main`.