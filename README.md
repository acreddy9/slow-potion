# slow-potion
Here lies the codebase for the Slow Potion band website :-)

## Limitations
In order for GitHub to host this site for free, it must be static (client-side only). Please see the [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits#usage-limits) documentation for other limitations on file size, repo size, deployment frequency, etc.

## Vue & Vite

This project is built with Vue 3 in Vite.

### Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

### Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

### Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

### Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

### Project Setup

```sh
npm install
```

#### Compile and Hot-Reload for Development

```sh
npm run dev
```

#### Build and deploy
This command is configured in package.json. It first calls the `predeploy` script (which just runs `npm run build`), then pushes the contents of the output `dist` folder to a branch called gh-pages. In settings, GitHub Pages needs to be configured to deploy from the gh-pages branch.

```sh
npm run deploy
```

#### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

