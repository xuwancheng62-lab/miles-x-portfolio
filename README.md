# Miles X — Portfolio

Bilingual pixel-art portfolio built with Astro, TypeScript and CSS.

Website: https://xuwancheng62-lab.github.io/miles-x-portfolio/

## Development

Requires Node.js 22.22 or newer.

```sh
npm ci
npm run dev
```

## Build and publish

```sh
npm run build
```

`main` contains source. `gh-pages` contains the static `dist/` output and `.nojekyll`. GitHub Pages serves the root of `gh-pages`.

To update the live site, rebuild and commit the contents of `dist/` to `gh-pages`. Pushing only `main` does not publish a new build.

All image and video paths use Astro's configured base path. Chinese and English are switched in the navigation.
