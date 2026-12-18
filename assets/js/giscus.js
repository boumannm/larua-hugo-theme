// Loads giscus (https://giscus.app) comments and keeps their theme in sync
// with the site's light/dark mode. Settings come from params.giscus through
// js.Build's params option (see _partials/comments.html).
import * as params from '@params';

const ORIGIN = 'https://giscus.app';
const root = document.documentElement;
const container = document.querySelector('.giscus');

function currentTheme() {
  return root.dataset.bsTheme === 'dark' ? params.darkTheme : params.lightTheme;
}

if (container) {
  const attributes = {
    src: `${ORIGIN}/client.js`,
    'data-repo': params.repo,
    'data-repo-id': params.repoId,
    'data-category': params.category,
    'data-category-id': params.categoryId,
    'data-mapping': params.mapping,
    'data-term': params.term,
    'data-strict': params.strict ? '1' : '0',
    'data-reactions-enabled': params.reactions ? '1' : '0',
    'data-emit-metadata': '0',
    'data-input-position': params.inputPosition,
    'data-theme': currentTheme(),
    'data-lang': params.lang,
    'data-loading': params.lazy ? 'lazy' : '',
    crossorigin: 'anonymous',
  };

  const script = document.createElement('script');
  for (const [name, value] of Object.entries(attributes)) {
    if (value) {
      script.setAttribute(name, value);
    }
  }
  script.async = true;
  container.append(script);

  // Follow the dark mode toggle without reloading the comments.
  new MutationObserver(() => {
    const frame = document.querySelector('iframe.giscus-frame');
    frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: currentTheme() } } }, ORIGIN);
  }).observe(root, { attributes: true, attributeFilter: ['data-bs-theme'] });
}
