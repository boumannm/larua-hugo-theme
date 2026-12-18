# Writing content

## Front matter

| Field | Effect |
| --- | --- |
| `title` | Post title |
| `date` | Publication date; also sorts the home page |
| `lastmod` | Shows "Updated …" when it is more than a day after `date`. With `enableGitInfo = true` Hugo fills it from Git |
| `author` | Name next to the avatar |
| `description` | Meta description and social card text; falls back to the summary |
| `featured` | Card image, post cover and share image |
| `images` | List of share images; overrides `featured` for Open Graph and Twitter/X cards |
| `type` | Set to `post` to list the page on the home page |
| `toc` | `true` shows a table of contents built from the headings |
| `categories`, `tags` | Taxonomy links on the post and the related-posts fallback |
| `comments` | `false` hides comments on this post |
| `draft` | Hugo leaves drafts out of production builds |

`hugo new content posts/<name>.md` creates a post with these fields filled in.

## Featured images

`featured` accepts:

- a file in the post's [page bundle](https://gohugo.io/content-management/page-bundles/):
  `featured: cover.jpg` next to `index.md`
- a path in `assets/`: `featured: images/cover.jpg`
- a path in `static/`: `featured: /images/cover.jpg`
- a URL

Images from a page bundle or `assets/` are resized (800 px wide for cards,
1600 px for the post cover, 1200 px for sharing) and converted to WebP. Images
in `static/` and URLs are used as they are.

## Summaries

Cards show the start of the post as plain text, clamped to four lines. To
choose the cut yourself, put `<!--more-->` on its own line, or set `summary`
in the front matter. See
[Content summaries](https://gohugo.io/content-management/summaries/).

## Markdown features

### Headings

`##`, `###` and `####` headings get an anchor link that appears on hover.
Every heading gets an `id`, so you can link to `#heading-name`.

### Alerts

GitHub-style alerts become coloured boxes:

```markdown
> [!NOTE]
> Useful information.

> [!TIP]
> A helpful suggestion.

> [!IMPORTANT]
> Something the reader needs to know.

> [!WARNING]
> Something that needs attention.

> [!CAUTION]
> A risky action.

> [!WARNING] Your own title
> Text after the type replaces the default title.
```

### Images and captions

```markdown
![Alt text describes the image](photo.jpg "The title becomes the caption.")
```

On its own line, with a title and the recommended
`wrapStandAloneImageWithinParagraph = false` setting, this renders as a
`<figure>` with a `<figcaption>`. Images are lazy-loaded; page bundle and
`assets/` images are resized to at most 1200 px and served as WebP.

### Code

Fenced code blocks get syntax highlighting. With
`markup.highlight.noClasses = false` the colours follow light and dark mode
(GitHub and GitHub Dark styles).
