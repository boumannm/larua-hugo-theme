# Larua for Hugo

A card-based blog theme for [Hugo](https://gohugo.io/), a spinoff of the
[Larua](https://github.com/spookthemes/larua-ghost-theme) theme for Ghost.

![Larua for Hugo](images/screenshot.png)

## What's new in 1.0

Version 1.0 is a rewrite for current Hugo. The 0.6.x theme no longer builds on
current Hugo versions; this one needs **Hugo 0.172.0 or newer**.

- **Current Hugo standards.** New template layout (`_partials/`, `_markup/`,
  `home.html`, `page.html`), `hugo.Generator`, `site.*`, minimum version
  declared in `hugo.toml`.
- **Dark mode.** Follows the visitor's system setting, has a toggle in the
  navbar and remembers the choice. Turn it off with `params.darkMode = false`.
- **Image processing.** Featured and Markdown images from page bundles or
  `assets/` are resized, converted to WebP and lazy-loaded.
- **Markdown extras.** Heading anchors, an optional table of contents,
  GitHub-style alerts (`> [!NOTE]`) and image captions.
- **Better posts.** Reading time, localized dates, an "Updated" date,
  newer/older post links, and related posts that actually show up.
- **Comments with giscus.** GitHub Discussions-based comments that follow dark
  mode. Disqus is still supported.
- **A lighter, cleaner look.** Same fonts, colours and layout, with a
  comfortable reading width for posts, a sticky navbar, softer cards, tag pills
  and roomier code blocks.
- **SEO and sharing.** Open Graph, Twitter/X cards and schema.org metadata,
  with your featured image as the share image.
- **Updated libraries.** Bootstrap 5.3.9 (CSS and JS now match), Font Awesome
  7.3.1. jQuery and the unmaintained Web Font Loader are gone.
- **Self-hosted fonts.** No requests to Google Fonts.
- **Multilingual.** English and Dutch strings included, plus a language switch.
- **Accessibility.** Valid HTML on every page, a skip link, labelled
  navigation, readable contrast and reduced-motion support.
- **Extension points.** Add your own code through `hooks/head-end.html`,
  `hooks/body-end.html` and `comments.html` without copying theme files.
- **About half the CSS removed.** Unused rules from the Ghost theme are gone and
  colours are now CSS custom properties.

See [CHANGELOG.md](CHANGELOG.md) for the full list, including what to change
when upgrading from 0.6.x.

## Features

- Responsive card layout for phones, tablets and desktops
- Dark mode with system detection and a toggle
- Featured images with automatic resizing and WebP
- Table of contents, heading anchors, alerts and figure captions
- Related posts by tag and category
- Author box with bio and social links (X, Bluesky, Mastodon, GitHub,
  Instagram, LinkedIn)
- Pagination, taxonomy pages and a 404 page
- Open Graph, Twitter/X cards and schema.org
- Comments with giscus (GitHub Discussions, follows dark mode) or Disqus
- Google Analytics through Hugo's built-in service
- English and Dutch; add your own language in `i18n/`

## Quick start

1. Install [Hugo](https://gohugo.io/installation/) **0.172.0 or newer**.
2. Add the theme to your site, in one of two ways:

   **As a Hugo Module** (needs [Go](https://go.dev/dl/)). Run
   `hugo mod init github.com/you/your-site` once in your site folder, then
   add to `hugo.toml`:

   ```toml
   [module]
     [[module.imports]]
       path = "github.com/boumannm/larua-hugo-theme"
   ```

   Update later with `hugo mod get -u github.com/boumannm/larua-hugo-theme`.

   **As a Git clone or submodule** (no Go needed):

   ```sh
   git submodule add https://github.com/boumannm/larua-hugo-theme themes/larua-hugo-theme
   ```

   and set `theme = "larua-hugo-theme"` in your `hugo.toml`.

3. Configure the theme (full example below; with a module import, leave out
   the `theme` line).
4. Create a post. The archetype fills in the front matter:

   ```sh
   hugo new content posts/my-first-post.md
   ```

5. Run `hugo server` and open <http://localhost:1313/>.

To try the theme before setting up your own site, run the example site from
the theme folder:

```sh
hugo server -s exampleSite --themesDir ../..
```

## Configuration

A complete `hugo.toml`. Every `params` value is optional; the theme ships
defaults for the images.

```toml
baseURL = "https://example.org/"
locale = "en-us"
title = "My blog"
theme = "larua-hugo-theme"
copyright = "© 2026 Jane Doe"

[pagination]
  pagerSize = 9

[[menu.main]]
  name = "Home"
  pageRef = "/"
  weight = 1
[[menu.main]]
  name = "Posts"
  pageRef = "/posts"
  weight = 2

[params]
  description = "Shown in search results and social cards."
  author = "Jane Doe"
  logo = "/images/logo.png"
  bgpattern = "/images/bgpattern.png"
  header = "/images/header/header.jpg"
  avatar = "/images/avatar/avatar.jpg"
  authorbio = "Jane writes about travel. **Markdown** works here."
  # darkMode = false        # light only, no toggle
  # dateFormat = ":date_long"

  # Comments with giscus; IDs from https://giscus.app (see docs/configuration.md)
  # [params.giscus]
  #   repo = "janedoe/blog"
  #   repoId = "R_..."
  #   category = "Announcements"
  #   categoryId = "DIC_..."

  [params.social]
    twitter = "janedoe"      # user name, also used for Twitter/X cards
    github = "janedoe"
    # bluesky = "janedoe.bsky.social"
    # mastodon = "https://mastodon.social/@janedoe"

[taxonomies]
  tag = "tags"
  category = "categories"

# Recommended: lets the theme turn titled images into <figure>s and style
# code blocks for light and dark mode.
[markup.goldmark.parser]
  wrapStandAloneImageWithinParagraph = false
[markup.highlight]
  noClasses = false
```

All options are described in [docs/configuration.md](docs/configuration.md).

## Writing posts

Posts need `type: post` to appear on the home page.

```yaml
---
title: "My first post"
date: 2026-12-18T10:00:00+01:00
author: "Jane Doe"
description: "One sentence for search results and social cards."
featured: cover.jpg     # page bundle, assets/, static/ or a URL
type: post
toc: true               # optional table of contents
categories: [travel]
tags: [hiking, mountains]
---
```

Front matter fields, alerts, images and the other Markdown features are covered
in [docs/content.md](docs/content.md).

## Customizing

Override any template by putting a file with the same path in your project's
`layouts/` folder. To add analytics, scripts or styles, override one of the
empty hook partials instead:

- `layouts/_partials/hooks/head-end.html`: end of `<head>`
- `layouts/_partials/hooks/body-end.html`: end of `<body>`
- `layouts/_partials/comments.html`: use a comment system other than giscus or Disqus

Colours and fonts are CSS custom properties (`--larua-*`). See
[docs/customization.md](docs/customization.md).

## Libraries

| Library | Version | Loaded from |
| --- | --- | --- |
| Bootstrap (CSS and JS) | 5.3.9 | jsDelivr, with Subresource Integrity |
| Font Awesome Free | 7.3.1 | jsDelivr, with Subresource Integrity |
| Caudex, Lalezar, Libre Franklin | Fontsource 5.3.1 | self-hosted in `static/fonts/` |

The fonts are licensed under the SIL Open Font License; the license texts are in
`static/fonts/`. [docs/maintenance.md](docs/maintenance.md) explains how to
update the libraries.

## Development

The theme itself needs only Hugo. The lint tools need Node.js 22.22.2,
24.15 or 26 and later:

```sh
npm install
npm run lint    # builds exampleSite, then html-validate, stylelint and ESLint
```

GitHub Actions runs the same checks with Hugo 0.172.0 and 0.172.3 on every push
and pull request. Dependabot opens weekly update PRs for the actions and the lint
tools.

## License

[GPL-3.0](LICENSE). The demo images in `static/images/` and the fonts in
`static/fonts/` keep their own licenses.
