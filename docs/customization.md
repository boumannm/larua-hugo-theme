# Customizing

## Overriding templates

Hugo uses a project file before a theme file with the same path. To change the
footer, copy `themes/larua-hugo-theme/layouts/_partials/footer.html` to
`layouts/_partials/footer.html` in your project and edit the copy.

| File | What it renders |
| --- | --- |
| `layouts/baseof.html` | HTML shell for every page |
| `layouts/home.html` | Home page cards |
| `layouts/list.html` | Section and term pages |
| `layouts/taxonomy.html` | Overview of all categories or tags |
| `layouts/page.html` | A single post |
| `layouts/404.html` | Not-found page |
| `_partials/head.html` | Everything in `<head>` |
| `_partials/header.html` | Navbar and cover image |
| `_partials/footer.html` | Footer (cached; keep it free of page-specific output) |
| `_partials/comments.html` | Picks giscus or Disqus |
| `_partials/comments/giscus.html` | giscus container and loader |
| `_partials/post-card.html` | One card |
| `_partials/author-section.html` | Author box |
| `_partials/related.html` | Related posts |
| `_partials/post-nav.html` | Newer/older links |
| `_partials/pagination.html` | Page numbers |
| `_partials/social-links.html` | Social icons |
| `_partials/date.html` | A formatted date |
| `_partials/featured-image.html` | Image lookup and processing (returns a dict) |
| `_markup/render-*.html` | Markdown headings, images and blockquotes |

## Hooks

These partials are empty in the theme. Override them to add code without
copying anything else:

| Partial | Rendered at |
| --- | --- |
| `_partials/hooks/head-end.html` | End of `<head>`: extra CSS, analytics, meta tags |
| `_partials/hooks/body-end.html` | End of `<body>`: scripts, widgets |
| `_partials/comments.html` | Under each post. The theme version shows giscus or Disqus when configured |

Example `layouts/_partials/hooks/head-end.html` that adds your own stylesheet
from `assets/css/custom.css`:

```go-html-template
{{ with resources.Get "css/custom.css" | minify | fingerprint }}
  <link rel="stylesheet" href="{{ .RelPermalink }}" integrity="{{ .Data.Integrity }}">
{{ end }}
```

## Colours and fonts

All colours and fonts are CSS custom properties. Override them in your own
stylesheet (loaded through `hooks/head-end.html`):

```css
:root {
  --larua-heading: #1d3557;
  --larua-font-body: Georgia, serif;
}

[data-bs-theme="dark"] {
  --larua-heading: #a8dadc;
}
```

| Property | Used for |
| --- | --- |
| `--larua-font-body`, `--larua-font-heading`, `--larua-font-ui` | Body text, headings, UI labels |
| `--larua-text`, `--larua-heading` | Text and headings |
| `--larua-muted`, `--larua-text-muted` | Decorative grey, readable secondary text |
| `--larua-hover`, `--larua-hover-soft` | Link hover colours |
| `--larua-page`, `--larua-surface`, `--larua-surface-alt` | Page background, content area, quotes and TOC |
| `--larua-border`, `--larua-border-soft` | Borders |
| `--larua-nav-bg`, `--larua-nav-text` | Navbar |
| `--larua-footer-bg`, `--larua-icon-bg`, `--larua-icon-text`, `--larua-rss` | Footer and social icons |
| `--larua-accent`, `--larua-accent-soft` | Keyboard focus rings and text selection |
| `--larua-radius`, `--larua-radius-sm` | Corner radius of cards, and of images, code and quotes |
| `--larua-measure` | Maximum width of post text (default `46rem`, about 75 characters) |
| `--larua-shadow` | Card shadow on hover |
| `--larua-nav-height` | Navbar height, used so anchor links don't land under the sticky navbar |

Bootstrap 5.3 components (alerts, pagination) switch to their dark variants on
their own, because the theme sets `data-bs-theme` on `<html>`.

## Dark mode

`assets/js/theme-init.js` runs inline in `<head>` and picks the theme before
the page is drawn: the visitor's stored choice, otherwise the system setting.
`assets/js/larua.js` handles the toggle button and stores the choice in
`localStorage` under `larua-theme`. With `params.darkMode = false`, neither
script is loaded.

## Translations

Strings live in `i18n/en.toml` and `i18n/nl.toml`. To change one, create the
same file in your project with only the keys you want to change.
