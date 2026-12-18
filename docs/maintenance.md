# Maintenance

Notes for whoever maintains the theme.

## Checks

Install the tools once with `npm install`, then run:

```sh
npm run lint
```

`npm run lint` builds `exampleSite` in production mode with
`--panicOnWarning`, so any Hugo warning fails the build, then runs:

- **html-validate** (`html-validate:recommended`) on every generated page.
  Hugo's `/page/1/` redirect stubs are skipped (`.htmlvalidateignore`).
- **stylelint** (`stylelint-config-standard`) on `assets/css/style.css`.
  `no-descending-specificity` is off; `.stylelintrc.json` says why.
  `fonts.css` and `syntax.css` are generated and not linted.
- **ESLint** (recommended rules) on `assets/js/`.

`--printUnusedTemplates` is not part of the build: the example site doesn't
configure giscus, so that partial would always be reported. Run it by hand
after removing templates to catch leftovers.

CI (`.github/workflows/ci.yml`) runs the same steps with the minimum and the
latest tested Hugo version. When you raise the minimum, update the version
matrix there and `min` in `hugo.toml` together.

Dependabot (`.github/dependabot.yml`) opens weekly PRs for the GitHub Actions
and the npm lint tools. Bootstrap, Font Awesome and the fonts are not covered;
update those by hand as described below.

## Updating Bootstrap and Font Awesome

Both are loaded from jsDelivr with Subresource Integrity hashes in
`layouts/_partials/head.html`. After changing a version number, compute the
new hash, otherwise browsers refuse the file:

```sh
curl -sL https://cdn.jsdelivr.net/npm/bootstrap@VERSION/dist/css/bootstrap.min.css \
  | openssl dgst -sha384 -binary | openssl base64 -A
```

Do the same for `bootstrap.bundle.min.js` and Font Awesome's `css/all.min.css`.
Check the release notes for class renames before upgrading a major version.

## Updating the fonts

The fonts come from [Fontsource](https://fontsource.org/). `assets/css/fonts.css`
is these files from the npm packages, joined, with the `woff` fallbacks
removed and `./files/` rewritten to `../fonts/`:

- `@fontsource/caudex`: `400.css`, `400-italic.css`, `700.css`, `700-italic.css`
- `@fontsource/lalezar`: `400.css`
- `@fontsource/libre-franklin`: `500.css`

The `.woff2` files they reference go in `static/fonts/`, next to the OFL
license texts.

## Syntax highlighting styles

`assets/css/syntax.css` is generated with:

```sh
hugo gen chromastyles --style=github       # light: scoped to html:not([data-bs-theme="dark"])
hugo gen chromastyles --style=github-dark  # dark: scoped to [data-bs-theme="dark"]
```

Add the scoping prefixes to each rule after generating.

## Screenshots

`images/screenshot.png` (1500×1000) and `images/tn.png` (900×600) are
required by the [Hugo themes site](https://github.com/gohugoio/hugoThemesSiteBuilder).
Take them from the example site's home page in light mode.
