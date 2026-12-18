# Configuration

Settings go in your project's `hugo.toml`. Everything under `params` is
optional.

## Site settings the theme uses

| Setting | Effect |
| --- | --- |
| `title` | Navbar brand, page titles, feed title |
| `locale` | `<html lang>`, date formatting, Open Graph locale |
| `copyright` | Footer text (Markdown allowed) |
| `[pagination] pagerSize` | Cards per page on the home, section and term pages (Hugo default: 10) |
| `[[menu.main]]` | Navbar links. Use `pageRef` for your own pages so the active link is highlighted |
| `[taxonomies]` | The theme links `categories` and `tags`; keep those names |

## `params`

| Param | Default | Effect |
| --- | --- | --- |
| `description` | none | Meta description and social cards when a page has no `description` |
| `author` | none | `<meta name="author">` and the author box fallback |
| `keywords` | none | String or list of strings for `<meta name="keywords">` |
| `logo` | `/images/logo.png` | Navbar logo, and favicon unless `favicon` is set |
| `favicon` | `logo` | Favicon path |
| `bgpattern` | `/images/bgpattern.png` | Page background pattern (darkened in dark mode) |
| `header` | `/images/header/header.jpg` | Cover image under the navbar |
| `avatar` | `/images/avatar/avatar.jpg` | Author picture on cards, posts and the author box |
| `authorbio` | none | Author box text, Markdown allowed. With no bio and no social links the box is hidden |
| `dateFormat` | `:date_medium` | Any [`time.Format`](https://gohugo.io/functions/time/format/) layout, e.g. `:date_long` or `2 January 2006` |
| `darkMode` | `true` | `false` removes the toggle and keeps the site light |
| `social.twitter` | none | X user name; also used for Twitter/X cards |
| `social.bluesky` | none | Bluesky handle, e.g. `jane.bsky.social` |
| `social.mastodon` | none | Full profile URL (links get `rel="me"` for verification) |
| `social.github` | none | GitHub user name |
| `social.instagram` | none | Instagram user name |
| `social.linkedin` | none | LinkedIn profile slug (the part after `/in/`) |

Image params (`header` and `bgpattern`) accept a path in `static/`, a path in
`assets/` (the image then gets resized and converted to WebP), or a URL.
`logo`, `favicon` and `avatar` are used as written.

## Comments

The theme supports two comment systems. giscus is used when
`params.giscus.repo` is set; otherwise Disqus, when
`services.disqus.shortname` is set. Turn comments off for one post with
`comments: false` in its front matter. For anything else, override
`layouts/_partials/comments.html`.

### giscus

[giscus](https://giscus.app) stores comments as GitHub Discussions. Readers
sign in with GitHub. It's free, has no ads and doesn't track visitors.

1. Use a **public** GitHub repository (it can be the one your site lives in).
2. Turn on Discussions in the repository settings.
3. Install the [giscus app](https://github.com/apps/giscus) on that repository.
4. Go to <https://giscus.app>, enter the repository and pick a discussion
   category ("Announcements" is a good choice: only maintainers and giscus can
   create discussions there). Copy the four IDs from the generated snippet.

```toml
[params.giscus]
  repo = "you/your-repo"
  repoId = "R_kgDO..."
  category = "Announcements"
  categoryId = "DIC_kwDO..."
```

Optional settings:

| Key | Default | Effect |
| --- | --- | --- |
| `mapping` | `pathname` | How a page finds its discussion: `pathname`, `url`, `title`, `og:title`, `specific` or `number` |
| `term` | none | The search term or discussion number for `specific` and `number` |
| `strict` | `false` | Match discussions by an exact hash of the title |
| `reactions` | `true` | Show reactions on the post |
| `inputPosition` | `bottom` | `top` puts the comment box above the comments |
| `lang` | site language | giscus UI language; falls back to `en` when giscus doesn't support the site language |
| `lightTheme` | `light` | [giscus theme](https://github.com/giscus/giscus/tree/main/styles/themes) in light mode |
| `darkTheme` | `dark` | giscus theme in dark mode |
| `lazy` | `true` | Load comments only when the reader scrolls near them |

The comments follow the site's dark mode toggle without reloading.

### Disqus

```toml
[services.disqus]
  shortname = "your-shortname"
```

Disqus shows ads on its free plan and loads third-party trackers, so EU sites
need consent before loading it.

## Analytics

| Setting | Effect |
| --- | --- |
| `[services.googleAnalytics] id` | Google Analytics 4, through Hugo's embedded partial |

Privacy settings for Disqus and Google Analytics live under Hugo's
[`[privacy]`](https://gohugo.io/configuration/privacy/) section.

## Recommended Markdown settings

The theme can't set these for you, because Hugo only lets a theme provide
params, menus, output formats and media types.

```toml
[markup.goldmark.parser]
  # Turn titled images on their own line into <figure> with a caption.
  wrapStandAloneImageWithinParagraph = false

[markup.highlight]
  # Use CSS classes so code blocks follow light and dark mode.
  noClasses = false
```

Without them, images stay inline and code blocks use Hugo's default inline
colours.

## Related posts

The theme first asks Hugo's
[related content](https://gohugo.io/content-management/related-content/)
for matches. Hugo's default config only indexes `keywords` and `date`, so most
sites fall through to the theme's own fallback: posts that share a tag, then
posts that share a category. To tune it, add a `[related]` section to your
config.

## Multilingual sites

Translations for English (`en`) and Dutch (`nl`) are included. For other
languages, copy `i18n/en.toml` to `i18n/<lang>.toml` in your project and
translate the values. When the site has more than one language, the navbar
shows links to the translations of the current page.
