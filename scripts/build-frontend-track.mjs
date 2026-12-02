/**
 * The frontend track.
 *
 * The exercises follow the w3schools frontend topic list: the CSS
 * frameworks, the preprocessor, jQuery, the browser APIs and the
 * build tools that hold it all together.
 *
 * The CSS and HTML exercises use the web checker, which reads tags,
 * properties and APIs rather than whole words, so their rules are
 * written as properties and selectors.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const CSS = 'css';
const HTML = 'html';
const JS = 'js';
const C = 'Frontend · ';

const exercises = [
  exercise({
    id: 'frontend-01-bootstrap-container',
    solution: "<div class=\"container\"><div class=\"row\">Tickets</div></div>", title: 'Use a Bootstrap container', chapter: C + 'Bootstrap', language: HTML, xp: 15,
    brief: 'Bootstrap lays the page out with a grid. Write a `<div>` with the class `container` that holds a `<div>` with the class `row`.',
    shapes: ["container", "row", '<div[^>]*class=["\'][^"\']*container[^"\']*["\']']
  }),
  exercise({
    id: 'frontend-02-bootstrap-grid',
    solution: "<div class=\"row\"><div class=\"col-md-6\">Schedule</div></div>", title: 'Place a column in the grid', chapter: C + 'Bootstrap', language: HTML, xp: 20,
    brief: 'A Bootstrap row holds columns. Write a `<div>` with the class `row` that contains a `<div>` with the class `col-md-6`.',
    shapes: ["row", "col-md-6", 'class=["\'][^"\']*col-md-6']
  }),
  exercise({
    id: 'frontend-03-bootstrap-components',
    solution: "<button type=\"button\" class=\"btn btn-primary\">Save</button>", title: 'Add a Bootstrap button', chapter: C + 'Bootstrap', language: HTML, xp: 20,
    brief: 'A Bootstrap button is a `<button>` or an `<a>` with the class `btn`. Write a `<button>` with the class `btn btn-primary` and the text "Save".',
    shapes: ["btn-primary", "Save", '<button[^>]*class=["\'][^"\']*btn[^"\']*["\']']
  }),
  exercise({
    id: 'frontend-04-bootstrap-navbar',
    solution: "<nav class=\"navbar navbar-expand-lg\"><a class=\"navbar-brand\" href=\"/\">Home</a></nav>", title: 'Build a navbar', chapter: C + 'Bootstrap', language: HTML, xp: 20,
    brief: 'A Bootstrap navbar is a `<nav>` with the class `navbar`. Write a `<nav>` with the class `navbar navbar-expand-lg` that contains an `<a>` with the class `navbar-brand`.',
    shapes: ["navbar-expand-lg", "navbar-brand", '<nav[^>]*class=["\'][^"\']*navbar[^"\']*["\']']
  }),
  exercise({
    id: 'frontend-05-bootstrap-grid-system',
    solution: "<div class=\"row\"><div class=\"col-lg-4\">Filters</div><div class=\"col-lg-8\">Results</div></div>", title: 'Use the twelve column grid', chapter: C + 'Bootstrap', language: HTML, xp: 20,
    brief: 'The Bootstrap grid has twelve columns. Write a `<div>` with the class `row` holding a `<div>` with the class `col-lg-4` and another with the class `col-lg-8`.',
    shapes: ["row", 'col-lg-4', 'col-lg-8']
  }),
  exercise({
    id: 'frontend-06-tailwind-utility',
    solution: "<div class=\"flex items-center justify-between\"><p>Subtotal</p><p>$18</p></div>", title: 'Style with a Tailwind class', chapter: C + 'Tailwind', language: HTML, xp: 20,
    brief: 'Tailwind puts the styling in the class attribute. Write a `<div>` with the class `flex items-center justify-between` that holds two `<p>` elements.',
    shapes: ["items-center", "justify-between", "<p", 'class=["\'][^"\']*flex[^"\']*["\']']
  }),
  exercise({
    id: 'frontend-07-tailwind-spacing',
    solution: "<div class=\"p-6 mb-4\"><p class=\"text-lg\">Order ready</p></div>", title: 'Set the spacing', chapter: C + 'Tailwind', language: HTML, xp: 20,
    brief: 'Tailwind has a spacing scale. Write a `<div>` with the class `p-6 mb-4` and a `<p>` inside it with the class `text-lg`.',
    shapes: ["mb-4", 'p-6', 'text-lg']
  }),
  exercise({
    id: 'frontend-08-tailwind-responsive',
    solution: "<div class=\"grid grid-cols-1 md:grid-cols-3\"><div>Red</div><div>Green</div><div>Blue</div></div>", title: 'Style for a wider screen', chapter: C + 'Tailwind', language: HTML, xp: 20,
    brief: 'A responsive class changes at a screen size. Write a `<div>` with the class `grid grid-cols-1 md:grid-cols-3` that holds three `<div>` elements.',
    shapes: ["grid-cols-1", 'md:grid-cols-3']
  }),
  exercise({
    id: 'frontend-09-sass-variables',
    solution: "$primary: #4f46e5;\n.btn { color: $primary; }", title: 'Make a Sass variable', chapter: C + 'Sass', language: CSS, xp: 20,
    brief: 'Sass variables hold a value that is used more than once. Write a Sass variable `$primary` holding the colour `#4f46e5`, then a rule `.btn` that uses it with `color: $primary`.',
    values: [{ property: 'color', value: '$primary' }],
    shapes: ['\\$primary\\s*:', 'color\\s*:\\s*\\$primary']
  }),
  exercise({
    id: 'frontend-10-sass-nesting',
    solution: ".card { padding: 1rem; &:hover { box-shadow: 0 2px 8px #888; } }", title: 'Nest the rules', chapter: C + 'Sass', language: CSS, xp: 20,
    brief: 'Sass lets a rule sit inside another. Write a rule `.card` with a `padding` and, nested inside it, a rule `&:hover` with a `box-shadow`.',
    shapes: ["padding\\s*:", "box-shadow\\s*:", '\\.card\\s*\\{', '&:hover']
  }),
  exercise({
    id: 'frontend-11-sass-mixin',
    solution: "@mixin rounded($radius) { border-radius: $radius; }\n.box { @include rounded(6px); }", title: 'Write a mixin', chapter: C + 'Sass', language: CSS, xp: 25,
    brief: 'A mixin is a block of styles that can be used again. Write a mixin called `rounded` that takes a `$radius` and sets `border-radius`, then use it in `.box`.',
    shapes: ["@include\\s+rounded", '@mixin\\s+rounded', 'border-radius']
  }),
  exercise({
    id: 'frontend-12-sass-extend',
    solution: "%message { padding: 1rem; }\n.notice { @extend %message; }", title: 'Extend a rule', chapter: C + 'Sass', language: CSS, xp: 25,
    brief: 'A placeholder can be shared and extended. Write a `%message` rule with a `padding` and a `.notice` rule that uses `@extend %message`.',
    shapes: ["padding\\s*:", "\\.notice", '@extend\\s+%message', '%message']
  }),
  exercise({
    id: 'frontend-13-jquery-select',
    solution: "const $items = $('.item');", title: 'Find an element with jQuery', chapter: C + 'jQuery', language: JS, xp: 20,
    brief: 'jQuery finds elements with a selector. Write a script that uses `$` to select every element with the class `item` and stores it in a variable named `$items`.',
    shapes: ["\\$items", '\\$\\(\\s*[\'"]\\.item[\'"]\\s*\\)']
  }),
  exercise({
    id: 'frontend-14-jquery-event',
    solution: "$('#save').on('click', saveItem);", title: 'Handle a click with jQuery', chapter: C + 'jQuery', language: JS, xp: 20,
    brief: 'jQuery listens for events with `.on`. Write a script that handles a `click` on the button with the id `save` and calls a function named `saveItem`.',
    shapes: ["#save", "saveItem", '\\.on\\s*\\(\\s*[\'"]click[\'"]']
  }),
  exercise({
    id: 'frontend-15-jquery-ajax',
    solution: "$.get('/api/items', showItems);", title: 'Make a request with jQuery', chapter: C + 'jQuery', language: JS, xp: 25,
    brief: 'jQuery makes requests with `$.get`. Write a script that calls `$.get` for the URL `/api/items` and handles the answer in a `function` named `showItems`.',
    shapes: ["/api/items", "showItems", '\\$\\.get\\s*\\(']
  }),
  exercise({
    id: 'frontend-16-jquery-dom',
    solution: "$('#status').text('Saved');", title: 'Change the page with jQuery', chapter: C + 'jQuery', language: JS, xp: 20,
    brief: 'jQuery changes the text of an element with `.text`. Write a script that sets the text of the element with the id `status` to "Saved".',
    shapes: ["#status", "Saved", '\\.text\\s*\\(']
  }),
  exercise({
    id: 'frontend-17-fetch-request',
    solution: "async function loadUsers() {\n  const response = await fetch('/api/users');\n  if (!response.ok) throw new Error('Could not load users');\n  return response.json();\n}", title: 'Fetch data from the network', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'The `fetch` function asks the network for something. Write an `async` function called `loadUsers` that calls `fetch` for the URL `/api/users` and awaits the answer.',
    shapes: ["/api/users", 'async\\s+function\\s+loadUsers', 'await\\s+fetch\\s*\\(']
  }),
  exercise({
    id: 'frontend-18-local-storage',
    solution: "localStorage.setItem('theme', 'dark');", title: 'Keep a value in local storage', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'Local storage keeps a value between visits. Write a script that puts the string "dark" into local storage under the key `theme` with `setItem`.',
    shapes: ["theme", "dark", 'localStorage\\.setItem\\s*\\(']
  }),
  exercise({
    id: 'frontend-19-session-storage',
    solution: "sessionStorage.setItem('count', String(document.querySelectorAll('.item').length));", title: 'Use session storage', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'Session storage lasts until the tab is closed. Write a script that stores the number of items under the key `count` with `sessionStorage.setItem`.',
    shapes: ["count", 'sessionStorage\\.setItem\\s*\\(']
  }),
  exercise({
    id: 'frontend-20-intersection-observer',
    solution: "const observer = new IntersectionObserver(entries => {\n  for (const entry of entries) entry.target.classList.toggle('visible', entry.isIntersecting);\n});\nobserver.observe(document.getElementById('card'));", title: 'Watch an element with the observer', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'The `IntersectionObserver` tells you when an element comes into view. Write a script that creates an `IntersectionObserver` named `observer` that watches the element with the id `card`.',
    shapes: ["card", "observer", 'new\\s+IntersectionObserver\\s*\\(', '\\.observe\\s*\\(']
  }),
  exercise({
    id: 'frontend-21-canvas-draw',
    solution: "const canvas = document.getElementById('board');\nconst ctx = canvas.getContext('2d');\nctx.fillRect(10, 10, 80, 40);", title: 'Draw on a canvas', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'A canvas is drawn on with its context. Write a script that gets the element with the id `board`, takes its `2d` context and fills a rectangle with `fillRect`.',
    shapes: ["board", 'getContext\\s*\\(\\s*[\'"]2d[\'"]', 'fillRect\\s*\\(']
  }),
  exercise({
    id: 'frontend-22-geolocation',
    solution: "navigator.geolocation.getCurrentPosition(showPosition);", title: 'Ask where the user is', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'The `geolocation` API asks the browser where the user is. Write a script that calls `navigator.geolocation.getCurrentPosition` and handles the position in a `function` called `showPosition`.',
    shapes: ["showPosition", 'navigator\\.geolocation\\.getCurrentPosition\\s*\\(']
  }),
  exercise({
    id: 'frontend-23-history-api',
    solution: "history.pushState(null, '', '/profile');", title: 'Change the address without a page load', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'The History API changes the address of the page without loading a new one. Write a script that calls `history.pushState` with the state `null`, the title `""` and the URL `/profile`.',
    shapes: ["/profile", "null", 'history\\.pushState\\s*\\(']
  }),
  exercise({
    id: 'frontend-24-service-worker',
    solution: "if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');", title: 'Register a service worker', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'A service worker runs in the background of the page. Write a script that registers the file `sw.js` with `navigator.serviceWorker.register`.',
    shapes: ["sw\\.js", 'navigator\\.serviceWorker\\.register\\s*\\(']
  }),
  exercise({
    id: 'frontend-25-web-components',
    solution: "class MyElement extends HTMLElement {}\ncustomElements.define('my-element', MyElement);", title: 'Write a custom element', chapter: C + 'Browser APIs', language: JS, xp: 25,
    brief: 'A custom element is a tag of your own. Write a class called `MyElement` that extends `HTMLElement` and register it with `customElements.define` under the name `my-element`.',
    shapes: ["my-element", 'class\\s+MyElement\\s+extends\\s+HTMLElement', 'customElements\\.define\\s*\\(']
  }),
  exercise({
    id: 'frontend-26-dom-query',
    solution: "const firstItem = document.querySelector('#list li');", title: 'Find an element in the page', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'The DOM can be searched with `querySelector`. Write a script that finds the first `<li>` element inside the element with the id `list` and stores it in a variable named `firstItem`.',
    shapes: ["#list", "li", "firstItem", 'querySelector\\s*\\(']
  }),
  exercise({
    id: 'frontend-27-dom-create',
    solution: "const item = document.createElement('li');\nitem.textContent = 'New';\ndocument.getElementById('list').appendChild(item);", title: 'Build an element in the page', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'An element is made with `createElement` and added with `appendChild`. Write a script that creates a `<li>` with the text "New" and appends it to the element with the id `list`.',
    shapes: ["New", "list", 'createElement\\s*\\(\\s*[\'"]li[\'"]', 'appendChild\\s*\\(']
  }),
  exercise({
    id: 'frontend-28-dom-events',
    solution: "document.getElementById('signup').addEventListener('submit', event => event.preventDefault());", title: 'Listen for an event', chapter: C + 'Browser APIs', language: JS, xp: 20,
    brief: 'An event listener is added with `addEventListener`. Write a script that listens for the `submit` event on the form with the id `signup` and stops the default with `preventDefault`.',
    shapes: ["signup", 'addEventListener\\s*\\(\\s*[\'"]submit[\'"]', 'preventDefault\\s*\\(']
  }),
  exercise({
    id: 'frontend-29-webpack-config',
    solution: "module.exports = { entry: './src/index.js', output: { filename: 'bundle.js' } };", title: 'Write a build configuration', chapter: C + 'Build tools', language: JS, xp: 25,
    brief: 'A build tool reads a configuration file. Write a `module.exports` that exports an object with an `entry` of `./src/index.js` and an `output` object with a `filename` of `bundle.js`.',
    shapes: ["\\./src/index\\.js", "bundle\\.js", 'module\\.exports\\s*=', 'entry']
  }),
  exercise({
    id: 'frontend-30-vite-config',
    solution: "export default { server: { port: 3000, proxy: { '/api': 'http://localhost:8080' } } };", title: 'Configure a dev server', chapter: C + 'Build tools', language: JS, xp: 25,
    brief: 'Vite reads a configuration file. Write an `export default` object with a `server` object that has a `port` of 3000 and a `proxy` object pointing `/api` at `http://localhost:8080`.',
    shapes: ["proxy", "/api", "localhost:8080", 'export\\s+default', 'port\\s*:\\s*3000']
  }),
  exercise({
    id: 'frontend-31-css-grid',
    solution: ".gallery { display: grid; grid-template-columns: repeat(3, 1fr); }", title: 'Lay out with CSS grid', chapter: C + 'Modern CSS', language: CSS, xp: 20,
    brief: 'CSS grid lays the page out in rows and columns. Write a rule for `.gallery` that sets `display` to `grid` and `grid-template-columns` to `repeat(3, 1fr)`.',
    values: [{ property: 'display', value: 'grid' }, { property: 'grid-template-columns', value: 'repeat(3, 1fr)' }],
    shapes: ['display\\s*:\\s*grid', 'grid-template-columns']
  }),
  exercise({
    id: 'frontend-32-css-flexbox',
    solution: ".row { display: flex; justify-content: space-between; }", title: 'Lay out with flexbox', chapter: C + 'Modern CSS', language: CSS, xp: 20,
    brief: 'Flexbox lines the children up in a row or a column. Write a rule for `.row` that sets `display` to `flex` and `justify-content` to `space-between`.',
    values: [{ property: 'display', value: 'flex' }, { property: 'justify-content', value: 'space-between' }],
    shapes: ['display\\s*:\\s*flex', 'justify-content']
  }),
  exercise({
    id: 'frontend-33-css-variables',
    solution: ":root { --brand: #4f46e5; }\n.btn { color: var(--brand); }", title: 'Use a custom property', chapter: C + 'Modern CSS', language: CSS, xp: 20,
    brief: 'A custom property holds a value for the whole page. Write a rule for `:root` that sets `--brand` to `#4f46e5`, then a rule for `.btn` that uses it in `color`.',
    values: [{ property: '--brand', value: '#4f46e5' }],
    shapes: ['--brand\\s*:', 'var\\(\\s*--brand']
  }),
  exercise({
    id: 'frontend-34-css-media-query',
    solution: "@media (min-width: 768px) { .container { padding: 2rem; } }", title: 'Change the style for a wide screen', chapter: C + 'Modern CSS', language: CSS, xp: 20,
    brief: 'A media query applies a style only at a certain width. Write a media query for `min-width: 768px` that sets the `padding` of `.container` to `2rem`.',
    values: [{ property: 'padding', value: '2rem' }],
    shapes: ['@media\\s*\\(\\s*min-width\\s*:\\s*768px\\s*\\)']
  }),
  exercise({
    id: 'frontend-35-dark-mode',
    solution: "@media (prefers-color-scheme: dark) { body { background: #111; color: #eee; } }", title: 'Support a dark colour scheme', chapter: C + 'Modern CSS', language: CSS, xp: 25,
    brief: 'The browser can say whether the reader wants a dark page. Write a `prefers-color-scheme` media query for `dark` that sets the `background` of `body` to `#111` and the `color` to `#eee`.',
    values: [{ property: 'background', value: '#111' }],
    shapes: ['@media\\s*\\(\\s*prefers-color-scheme\\s*:\\s*dark\\s*\\)']
  }),
  exercise({
    id: 'frontend-36-form-validation',
    solution: "<input id=\"email\" type=\"email\" required pattern=\"[^@\\s]+@[^@\\s]+\\.[^@\\s]+\">", title: 'Mark a field as required', chapter: C + 'Forms', language: HTML, xp: 20,
    brief: 'The browser checks a field before the form is sent. Write an `<input>` with the id `email`, the type `email`, the attribute `required` and the attribute `pattern` for an email address.',
    shapes: ["type\\s*=\\s*['\"]email['\"]", "id\\s*=\\s*['\"]email['\"]", '<input[^>]*required', 'pattern=']
  })
];

await writeTrack('frontend', exercises);
