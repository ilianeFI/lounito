import './header.js';
import './reveal.js';
import './filters.js';
import './form.js';

// Keep bookmarked portfolio links pointing to the corresponding project.
if (location.pathname.endsWith('/work-case-study.html')) {
  const legacyPages = new Map([['0', 'boutique.html'], ['1', 'adherent-cdt.html']]);
  const page = legacyPages.get(new URLSearchParams(location.search).get('project'));
  if (page) location.replace(page);
}
