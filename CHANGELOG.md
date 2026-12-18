# Changelog

## 1.0.1 (2026-12-18)

- The theme is now a Hugo Module (`go.mod` with module path
  `github.com/boumannm/larua-hugo-theme`). Add it with `[[module.imports]]`
  instead of cloning it; see the README. Cloning and submodules still work.

## 1.0.0 (2026-12-18)

A rewrite for current Hugo. The 0.6.x theme stopped building on recent Hugo
versions because `.Hugo.Generator` was removed.

### Upgrading from 0.6.x

1. Use **Hugo 0.172.0 or newer**. Older versions print a compatibility warning.
2. Rename `config.toml` to `hugo.toml` (recommended, not required).
3. Replace `languageCode` with `locale`, and `paginate` with
   `[pagination] pagerSize`. Remove `canonifyurls`, `contentdir`, `layoutdir`
   and `publishdir` unless you really need them.
4. The theme folder is called `larua-hugo-theme` when you clone it, so set
   `theme = "larua-hugo-theme"`. The old README said `larua-hugo`.
5. The footer Twitter link now comes from `params.social.twitter`. Without it,
   no Twitter/X icon is shown (0.6.x linked to `twitter.com/#`).
6. If you overrode theme templates, move them: `layouts/partials/` becomes
   `layouts/_partials/`, and `layouts/_default/single.html` becomes
   `layouts/page.html`.
7. Optional: add the two `markup` settings from the README to get figure
   captions and code highlighting that follows dark mode.

### Hugo

- New template layout: `baseof.html`, `home.html`, `list.html`, `page.html`,
  `taxonomy.html`, `404.html`, `_partials/` and `_markup/`. Removed
  `_default/` and the unused top-level `partials/` folder.
- `baseof.html` is now the only HTML shell. In 0.6.x every template built its
  own page, and `head.html` emitted `<html><body><head>` in the wrong order.
- `.Hugo.Generator` → `hugo.Generator`, `.Site` → `site`.
- Minimum version declared in `hugo.toml` (`[module.hugoVersion] min`)
  instead of `theme.toml` `min_version`.
- CSS goes through Hugo Pipes: concatenated, minified, fingerprinted and
  loaded with Subresource Integrity in production.
- JavaScript is bundled with `js.Build` (esbuild).
- Category and tag links come from `.GetTerms`. The hand-built
  `/categories/...` URLs broke on names with spaces or capitals.
- The home page lists `site.RegularPages` with `type: post`. In 0.6.x it used
  `.Pages`, which on the home page only returns sections.
- Theme defaults for `logo`, `bgpattern`, `header` and `avatar` in the theme's
  `hugo.toml`, so a new site renders without any params.
- `partialCached` for the footer.

### New features

- Dark mode: follows the system setting, toggle in the navbar, choice stored in
  `localStorage`, no flash of the wrong theme. `params.darkMode = false`
  turns it off.
- Image processing for featured and Markdown images in page bundles or
  `assets/`: resized, converted to WebP, with `width`/`height` and lazy
  loading. Images in `static/` and remote URLs still work as before.
- Render hooks: heading anchors, image figures with captions, GitHub-style
  alerts (`> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`).
- Table of contents with `toc: true`.
- Reading time, localized dates (`params.dateFormat`), and an "Updated" line
  when `lastmod` is more than a day after `date`.
- Newer/older post navigation.
- Related posts work out of the box. They use Hugo's related-content config
  when it finds matches and fall back to shared tags, then categories.
- Open Graph, Twitter/X cards and schema.org via Hugo's embedded partials. The
  featured image is used as the share image.
- Social links for X, Bluesky, Mastodon, GitHub, Instagram and LinkedIn
  (`params.social`), in the footer and the author box.
- Comments with giscus (`params.giscus`): GitHub Discussions-based, no ads or
  tracking, lazy-loaded, and the comment theme follows the dark mode toggle.
  Disqus (`services.disqus.shortname`) remains supported. Comments can be
  turned off per post with `comments: false`.
- Google Analytics (`services.googleAnalytics.id`).
- Language switch for multilingual sites; English and Dutch translations.
- Extension points: `hooks/head-end.html`, `hooks/body-end.html`,
  `comments.html`.
- A taxonomy overview page and a real 404 page.
- Footer shows `copyright` when set.
- Syntax highlighting styles for light and dark mode (with
  `markup.highlight.noClasses = false`).
- An `exampleSite` with demo posts.

### Design

The fonts, grey palette, cover image and card layout are unchanged. Details
are updated:

- Post text is limited to a readable width (about 75 characters per line),
  with a little more line height and balanced heading breaks.
- The navbar stays at the top while scrolling, with a frosted-glass blur.
  Anchor links land below it.
- Cards have a solid hairline border instead of a dotted one, rounder corners,
  titles over two lines instead of one, and a small lift on hover. The whole
  card is clickable, and cards in a row line up at the bottom.
- Categories and tags are shown as pills; the category overview shows counts.
- Code blocks have padding, rounded corners and tighter line spacing.
- The post header shows "Written by …" under the avatar.
- The dark mode button shows a moon or a sun.
- Keyboard focus rings and text selection use the red from the logo.
- Smooth scrolling and the hover lift are off when the visitor prefers
  reduced motion.

### Libraries

- Bootstrap 4.5.3 CSS + 5.0.1 JS → **5.3.9** for both. The mismatch broke the
  mobile menu toggle in 0.6.x.
- Font Awesome 5.7.1 → **7.3.1**. The Twitter icon is now the X logo.
- Removed jQuery 3.6.0 (Bootstrap 5 doesn't need it).
- Removed Web Font Loader 1.6.28 (unmaintained since 2017) and Google Fonts.
  Caudex, Lalezar and Libre Franklin are now self-hosted woff2 files from
  Fontsource 5.3.1.

### Fixes

- `datetime` attributes used the layout `2006-01-13`, which produces wrong
  dates. Now `2006-01-02`.
- The footer pointed at `/assets/bgpattern.png?v=...`, a leftover Ghost path
  that doesn't exist.
- `<p>{{ .Content }}</p>` nested paragraphs inside a paragraph.
- Related posts were wrapped in `<ul>` with `<div>` children.
- Card summaries no longer include headings or quotes from the post body; they
  show plain text, clamped to four lines.
- List bullets no longer hang outside the content on phones.
- Empty author box is hidden when there is no bio and no social links.
- The content box on short pages (the category overview, the 404 page)
  shrank to the width of its text.
- Dutch translations: clearer wording ("startpagina", "Direct naar de
  inhoud", "Inhoudsopgave"), and the CAUTION and WARNING alert titles were
  swapped so the red alert has the stronger word.

### Cleanup

- `style.css` went from 1,698 to about 850 lines (including the new features). Removed about 100 unused
  selectors from the Ghost theme (Koenig cards, carousel, collections, Ghost
  error pages and more).
- Colours and fonts are CSS custom properties (`--larua-*`).
- Merged duplicate breakpoint rules and dropped most `!important`
  declarations, which only existed to override Bootstrap 4.
- Post cards are one partial (`post-card.html`) instead of three copies.
- Hard-coded strings moved to `i18n/`.
- Every template starts with a comment explaining what it does and what
  context it expects.

### Quality

- All generated pages pass `html-validate:recommended`.
- CSS passes `stylelint-config-standard`, JavaScript passes ESLint's
  recommended rules.
- GitHub Actions builds the example site with Hugo 0.172.0 and 0.172.3 and
  runs all three linters.
- Dependabot keeps the actions and lint tools up to date.

## 0.6.x (2021)

Releases 0.6.0 to 0.6.3.1. See the
[GitHub releases](https://github.com/boumannm/larua-hugo-theme/releases)
for their notes.
