---
title: "Theme features"
date: 2026-11-20T09:00:00+01:00
lastmod: 2026-12-10T09:00:00+01:00
author: "Jane Doe"
description: "A tour of the Markdown features Larua supports."
featured: camera.jpg
type: post
toc: true
categories: [photography]
tags: [film, hugo]
---

This post is a [page bundle](https://gohugo.io/content-management/page-bundles/):
its featured image sits next to `index.md`, so Hugo resizes it and serves WebP.

<!--more-->

## Alerts

> [!NOTE]
> GitHub-style alerts render as Bootstrap alerts.

> [!TIP]
> Five types are supported: note, tip, important, warning and caution.

> [!WARNING] Custom title
> You can give an alert its own title.

## Images

A Markdown image with a title becomes a figure with a caption:

![A camera on a wooden table](camera.jpg "Images in a page bundle are resized and lazy-loaded.")

## Code

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello from Larua")
}
```

## Quotes

> Integer posuere erat a ante venenatis dapibus posuere velit aliquet.

### A smaller heading

Hover over a heading to see its anchor link.
