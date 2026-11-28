/**
 * The search page.
 *
 * The page is a heading and a box. The search itself is in
 * course-search.js, because the same search is used on the workbench and
 * in the library.
 */

import { attachSearch } from './course-search.js';

attachSearch('[data-search-root]', {
  placeholder: 'Try: subnet, docker, page file, gradient',
  label: 'Search the material'
});

// A reader who arrives from a link with a search already written opens
// straight into the results.
const query = new URLSearchParams(location.search).get('q');
if (query) {
  const input = document.querySelector('.course-search-input');
  if (input) {
    input.value = query;
    input.focus();
  }
}
