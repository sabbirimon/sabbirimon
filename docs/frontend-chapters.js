/**
 * The Frontend Lab chapters.
 *
 * The Frontend path in eight chapters: Bootstrap and Tailwind for the
 * layout, Sass for the stylesheet language, jQuery for the older code, and
 * the browser APIs, the build tools, the modern CSS and the forms.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const FRONTEND_COURSE = {
  name: 'The Frontend Bench: CSS and the Browser',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'Bootstrap: the grid, the components and the utilities',
    'Tailwind: the utility classes and the design tokens',
    'Sass: variables, nesting, mixins and the extends',
    'jQuery: selectors, events and AJAX',
    'The browser APIs: the DOM, storage, fetch and observers',
    'Build tools: a bundler, a package manager and a linter',
    'Modern CSS: custom properties, grid, flexbox and nesting',
    'Forms: validation, the parts and the accessibility'
  ],
  outcome: 'Build a front end that looks right on every screen, works without JavaScript, and is put together by a build you can repeat.',
  needs: 'You need HTML and some CSS. Every tool here is free and runs in the browser or on the command line.',
  tools: [
    {
      name: 'Bootstrap',
      purpose: 'The CSS framework that gives you a grid, a dozen components and a set of utilities. It is the fastest way to a page that works on every screen.',
      download: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/',
      linkText: 'Docs at getbootstrap.com',
      tutorial: [
        'Add the compiled CSS from a CDN with one link tag in the head of the page.',
        'Add the bundle JavaScript at the end of the body, before your own script.',
        'Write a container and a row with a column inside, and open the page: the columns sit side by side.',
        'Add a navbar and a button from the components page and see the classes that make them work.',
        'Turn on the grid overlay with the Bootstrap CSS helper, or check the breakpoints with the responsive classes.'
      ],
      code: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>\n\n<div class="container">\n  <div class="row">\n    <div class="col-md-4">One</div>\n    <div class="col-md-4">Two</div>\n    <div class="col-md-4">Three</div>\n  </div>\n</div>'
    },
    {
      name: 'Tailwind CSS',
      purpose: 'The utility-first framework. Instead of writing a class for a component, you compose the look out of small utilities, which keeps the markup and the styling in one place.',
      download: 'https://tailwindcss.com/docs/installation',
      linkText: 'Docs at tailwindcss.com',
      tutorial: [
        'Install it with "npm install -D tailwindcss @tailwindcss/cli".',
        'Create the input file with "@import \\"tailwindcss\\";" and build it with the CLI.',
        'Write a class such as "flex items-center gap-4 rounded-lg bg-slate-100 p-6".',
        'Read the spacing scale in the documentation: 2 is half a rem, 4 is a rem and 8 is two.',
        'Use the IntelliSense extension and it will offer you every class as you type.'
      ],
      code: '<div class="mx-auto max-w-3xl p-6 shadow-lg ring-1 ring-slate-900/10">\n  <h2 class="text-2xl font-semibold text-slate-900">Course</h2>\n  <p class="mt-2 text-slate-600">Composed out of utilities.</p>\n</div>\n\n/* src/input.css */\n@import "tailwindcss";'
    },
    {
      name: 'Sass',
      purpose: 'The stylesheet language that adds variables, nesting, mixins and functions to CSS. It is what stops a large stylesheet turning into a pile of copy and paste.',
      download: 'https://sass-lang.com/install/',
      linkText: 'Install at sass-lang.com',
      tutorial: [
        'Install it with "npm install -D sass" or with "dart-sass" if you prefer a standalone binary.',
        'Create a file called styles.scss and write a variable: "$brand: #2563eb;".',
        'Compile it with "npx sass styles.scss styles.css" and open the output.',
        'Watch it with "npx sass --watch styles.scss styles.css".',
        'Look at the output: the nesting is flattened and the variables are replaced, so the browser still gets plain CSS.'
      ],
      code: '$brand: #2563eb;\n$radius: 12px;\n\n.card {\n  color: $brand;\n  border-radius: $radius;\n\n  & .title { font-weight: 600; }\n}\n\nnpx sass --watch styles.scss styles.css'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const FRONTEND_CHAPTERS = {
  'Frontend · Bootstrap': {
    goal: 'Build a responsive page with the grid and the components.',
    material: [
      {
        title: 'The grid',
        body: 'The grid is a set of twelve columns inside a container, and every row is divided between them. The `col` classes say how many columns to take, and the `md`, `lg` and `xl` prefixes say the breakpoint the rule starts at. A column with no prefix is the same width at every size.',
        code: '<div class="container">\n  <div class="row">\n    <div class="col-12 col-md-6 col-lg-4">A</div>\n    <div class="col-12 col-md-6 col-lg-4">B</div>\n    <div class="col-12 col-md-12 col-lg-4">C</div>\n  </div>\n</div>\n\ncol-12   always full width\ncol-md-6 half width from the md breakpoint up',
        chart: {
          kind: 'meters',
          title: 'The columns at each breakpoint',
          caption: 'Bootstrap is a twelve-column grid. How many of those columns a row uses is what decides the layout.',
          data: [
            { label: 'xs — 1 column', value: 1, max: 12, color: '#65b2ff' },
            { label: 'sm — 6 columns', value: 6, max: 12, color: '#95ffa4' },
            { label: 'md — 6 columns', value: 6, max: 12, color: '#95ffa4' },
            { label: 'lg — 12 columns', value: 12, max: 12, color: '#ffb86c' },
            { label: 'xl — 12 columns', value: 12, max: 12, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The breakpoints',
        body: 'There are five, and they are named by the device they start at: `sm` at 576 pixels, `md` at 768, `lg` at 992, `xl` at 1200 and `xxl` at 1400. The rule is mobile first: the class without a prefix is the small screen rule, and the prefix adds to it.',
        code: 'sm    576px\nmd    768px\nlg    992px\nxl   1200px\nxxl   1400px\n\n/* mobile first */\n.card { padding: 1rem; }\n@media (min-width: 768px) { .card { padding: 2rem; } }',
        chart: {
          kind: 'bar',
          title: 'The breakpoints and what they cover',
          caption: 'Below the smallest breakpoint the layout is one column; between them the grid has more columns.',
          data: [
            { label: 'xs — under 576', value: 1, color: '#65b2ff' },
            { label: 'sm — 576 and up', value: 2, color: '#95ffa4' },
            { label: 'md — 768 and up', value: 3, color: '#ffb86c' },
            { label: 'lg — 992 and up', value: 4, color: '#b9a6ff' },
            { label: 'xl — 1200 and up', value: 5, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'The spacing and the utilities',
        body: 'Bootstrap has a spacing scale where every step is a rem: 0, 1, 2, 3, 4, 5 and then the automatic steps 6 to 11. The `m` and `p` classes take the direction as `t`, `b`, `s`, `e`, `x` or `y`, so `mt-3` is a top margin of one rem and `px-2` is a left and right padding of half a rem.',
        code: 'p-0 p-1 p-2 p-3 p-4 p-5   padding\nm-0 m-1 m-2 m-3 m-4 m-5   margin\nmt-3 mb-2 ms-4 me-1        one direction\npx-2 py-5                 both axes\n\nd-flex d-grid d-block d-none\ntext-center text-start text-end\nw-50 w-100 h-100'
      },
      {
        title: 'The components',
        body: 'A component is a piece of markup plus the classes that make it work, and Bootstrap ships a lot of them: buttons, navbars, cards, modals, dropdowns, tabs and alerts. They are styled by the framework, so you use the classes the documentation gives and you do not write the CSS yourself.',
        code: '<nav class="navbar navbar-expand-lg bg-body-tertiary">\n  <div class="container">\n    <a class="navbar-brand" href="/">IMON</a>\n    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">\n      <span class="navbar-toggler-icon"></span>\n    </button>\n    <div class="collapse navbar-collapse" id="nav">\n      <ul class="navbar-nav">\n        <li class="nav-item"><a class="nav-link active" href="/">Home</a></li>\n      </ul>\n    </div>\n  </div>\n</nav>'
      },
      {
        title: 'The JavaScript parts',
        body: 'Some components need JavaScript: the navbar toggle, the modal, the dropdown and the carousel. The bundle includes them all, and they are triggered with `data-bs-toggle` and a target. Without the bundle script on the page, those components simply do nothing.',
        code: '<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#signup">\n  Sign up\n</button>\n\n<div class="modal fade" id="signup" tabindex="-1">\n  <div class="modal-dialog">\n    <div class="modal-content">\n      <div class="modal-body">Form goes here</div>\n    </div>\n  </div>\n</div>\n\n<script src="bootstrap.bundle.min.js"></script>'
      },
      {
        title: 'Customising it',
        body: 'The CSS is built from Sass variables, so you can change the brand colour and the radius and rebuild. The CDN version cannot be changed that way, so for anything beyond a small site you install the package and edit `_variables.scss`. The `data-bs-theme` attribute switches between the light and the dark theme.',
        code: '// custom.scss\n$primary: #7c3aed;\n$border-radius: 0.75rem;\n$enable-dark-mode: true;\n\n@import "bootstrap/scss/bootstrap";\n\n/* or on the element:\n   <body data-bs-theme="dark"> */'
      }
    ],
    exam: 'Write a row of three columns that stack on a phone and sit side by side on a laptop, and name the five breakpoints.',
    outcome: 'You can lay a page out with the grid and style it with the components without writing much CSS at all.'
  },
  'Frontend · Tailwind': {
    goal: 'Style a page by composing utility classes.',
    material: [
      {
        title: 'Utilities instead of classes',
        body: 'Tailwind gives you thousands of single-purpose classes: `flex`, `p-4`, `text-lg`, `bg-white`, `rounded-xl`. You put them in the markup and the result is a styled element. The idea is that the class names describe exactly what is done, so there is no naming to invent and no stylesheet to keep in step.',
        code: '<div class="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-6 shadow-sm">\n  <h2 class="text-lg font-semibold text-slate-900">Tracks</h2>\n  <a class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500">\n    Browse\n  </a>\n</div>'
      },
      {
        title: 'The spacing and the type scale',
        body: 'The spacing scale is rem based and the numbers go 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16 and up. The number is multiplied by 0.25 rem, so `p-4` is one rem and `gap-2` is half a rem. The type scale runs from `text-xs` to `text-9xl` and the font weights from `font-light` to `font-black`.',
        code: 'p-4      padding: 1rem\np-1      padding: 0.25rem\ngap-2     gap: 0.5rem\nmt-8     margin-top: 2rem\n\ntext-xs text-sm text-base text-lg text-xl text-2xl\nfont-light font-normal font-medium font-semibold font-bold',
        chart: {
          kind: 'bar',
          title: 'The spacing scale',
          caption: 'Tailwind uses one scale for every gap, margin and padding, so the page has a rhythm without anybody setting it by hand.',
          data: [
            { label: '1 — 0.25rem', value: 1, color: '#65b2ff' },
            { label: '2 — 0.5rem', value: 2, color: '#95ffa4' },
            { label: '4 — 1rem', value: 4, color: '#ffb86c' },
            { label: '8 — 2rem', value: 8, color: '#b9a6ff' },
            { label: '16 — 4rem', value: 16, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'The states and the modifiers',
        body: 'A class can be conditional with a prefix: `hover:`, `focus:`, `active:`, `disabled:`, `first:`, `last:` and `dark:`. The prefix goes at the front and the class follows, so `hover:bg-slate-100` is the background on hover. The `group` and `peer` classes let a child respond to the state of a parent or a sibling.',
        code: '<button class="bg-indigo-600 text-white hover:bg-indigo-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 active:bg-indigo-700">\n  Save\n</button>\n\n<div class="group">\n  <span class="group-hover:text-indigo-600">Hover me</span>\n</div>\n\n<input class="peer" />\n<p class="peer-focus:text-indigo-600">The input is focused</p>'
      },
      {
        title: 'Flexbox and grid in Tailwind',
        body: 'The layout utilities are the framework names for the CSS display properties. `flex` and `inline-flex` set the display, `grid` sets the grid, `justify-between` and `items-center` are the flexbox alignment properties, and `grid-cols-3` sets the number of columns in a grid.',
        code: '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">\n  <h1 class="text-2xl">Course</h1>\n  <nav class="flex gap-4">...</nav>\n</div>\n\n<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">\n  <Card /> <Card /> <Card />\n</div>'
      },
      {
        title: 'The dark mode and the theme',
        body: 'Tailwind 4 uses the `dark:` variant, which follows the operating system by default and can be forced onto an element with the `dark` class. The design tokens are CSS custom properties, so a theme is a set of variables and the utilities read from them.',
        code: '<html class="dark">\n\n<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">\n  Content\n</div>\n\n/* the tokens are CSS variables */\n:root { --color-indigo-600: oklch(0.51 0.22 277); }'
      },
      {
        title: 'Repeating and the components layer',
        body: 'A long list of utilities in the markup is where Tailwind stops being pleasant. The answer is to extract a component with the `@apply` directive, which writes a set of utilities into a class of your own, or to use a component layer with a small JavaScript file that assembles the utilities.',
        code: '@layer components {\n  .btn {\n    @apply inline-flex items-center rounded-md px-3 py-2 text-sm font-medium;\n  }\n  .btn-primary {\n    @apply bg-indigo-600 text-white hover:bg-indigo-500;\n  }\n}\n\n<button class="btn btn-primary">Save</button>'
      }
    ],
    exam: 'Write a row of elements that stack on a phone and sit in a line on a laptop, and say what the group and peer classes are for.',
    outcome: 'You can style a page entirely from the markup and keep the styling consistent without a stylesheet.'
  },
  'Frontend · Sass': {
    goal: 'Write a stylesheet that stays readable as it grows.',
    material: [
      {
        title: 'The variables',
        body: 'A Sass variable holds a value and starts with a dollar sign. It is replaced with that value when the file is compiled, so the browser never sees it. They are used for the colours, the spacing and the breakpoints that appear more than once.',
        code: '$brand: #2563eb;\n$brand-dark: #1d4ed8;\n$radius: 12px;\n$font-stack: system-ui, -apple-system, "Segoe UI", sans-serif;\n\n.button {\n  background: $brand;\n  border-radius: $radius;\n  font-family: $font-stack;\n}'
      },
      {
        title: 'The nesting',
        body: 'A rule can go inside another rule and the parent selector is added to the front. It is the feature that saves the most typing, and it keeps the styles for a component in one place. The `&` refers to the parent selector itself.',
        code: '.card {\n  padding: 1rem;\n\n  & .title { font-weight: 600; }\n  &.is-active { border-color: #2563eb; }\n  &::after { content: ""; }\n}\n\n/* compiles to:\n.card .title { ... }\n.card.is-active { ... } */'
      },
      {
        title: 'The variables as the scope',
        body: 'A variable set inside a rule is local to it and everything nested inside, and it does not leak out. Setting a variable in a block and then using it in a nested rule is how you build a modifier without repeating the whole rule.',
        code: '.button {\n  $padding: 0.5rem 1rem;\n\n  padding: $padding;\n\n  &--large {\n    $padding: 0.75rem 1.5rem;\n    padding: $padding;\n  }\n}'
      },
      {
        title: 'The mixins',
        body: 'A mixin is a block of CSS you can include wherever you want, and it can take arguments. It is the right tool for a rule that repeats with different values, such as a media query block or a button colour. `@include` puts it in, `@content` lets the caller add to it.',
        code: '@mixin respond($breakpoint) {\n  @media (min-width: $breakpoint) {\n    @content;\n  }\n}\n\n@mixin button-variant($bg, $hover) {\n  background: $bg;\n  &:hover { background: $hover; }\n}\n\n.card {\n  @include respond(768px) { padding: 2rem; }\n}\n\n.btn-primary { @include button-variant(#2563eb, #1d4ed8); }'
      },
      {
        title: 'The extends and the placeholder',
        body: 'A placeholder selector is written with a percent sign and nothing is emitted for it. A rule that extends it repeats the placeholder styles, and the shared part is emitted once. It is how a set of buttons shares one base without repeating it.',
        code: '%btn-base {\n  display: inline-flex;\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n}\n\n.btn-primary { @extend %btn-base; background: #2563eb; }\n.btn-ghost  { @extend %btn-base; background: transparent; }\n\n/* %btn-base appears once in the output */'
      },
      {
        title: 'The functions, the maps and the modules',
        body: 'Sass has functions that work on numbers, colours and strings, so you can do arithmetic in the stylesheet. A map holds key and value pairs and you can look a value up in it. A partial is a file whose name starts with an underscore and is pulled in with `@use`, and it is how a stylesheet is split into parts.',
        code: '$spacing: (small: 0.5rem, medium: 1rem, large: 2rem);\n\n.card {\n  padding: spacing(medium);\n  margin-bottom: spacing(small);\n}\n\n@use "variables" as v;\n@use "mixins";\n\n// _variables.scss\n$v: (\n  "small": 0.5rem,\n  "medium": 1rem\n);'
      }
    ],
    exam: 'Write a mixin with an argument, say what the `&` does inside a nested rule, and explain what a partial is.',
    outcome: 'You can write a stylesheet with variables, nesting and mixins that still compiles to plain CSS.'
  },
  'Frontend · jQuery': {
    goal: 'Use the library that older code is written with, and read it well.',
    material: [
      {
        title: 'Why it is still here',
        body: 'jQuery was the reason the DOM was usable from JavaScript, and a very large amount of the code on the internet is written with it. You will meet it in old projects and in plugins that have not been rewritten. It is still worth knowing, and it is not worth choosing for new work.',
        code: '<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>\n\n// the shorthand\njQuery(function ($) {\n  // the DOM is ready here, and $ is jQuery\n  $(".button").on("click", function () {\n    console.log($(this).text());\n  });\n});'
      },
      {
        title: 'The selectors',
        body: 'The selector syntax is the CSS one, with a few extensions. `$("#id")` finds by id, `$(".class")` by class and `$("tag")` by tag. There are also the jQuery-only ones: `:first`, `:last`, `:even`, `:odd`, `:eq(n)` and `:contains("text")`.',
        code: '$("p")            every paragraph\n$("#main")         the element with that id\n$(".item")        every element with that class\n$("a[href^=\'http\']")   links that start with http\n$("li:first")      the first list item\n$("li:contains(\'Go\')")   items holding that text\n$("input[type=text]")     by attribute'
      },
      {
        title: 'The chaining',
        body: 'Most methods return the jQuery object, so the calls can be chained. `each` walks the elements, `filter` keeps the ones that match and `find` searches inside each one. The methods called on a set apply to every element in it.',
        code: '$(".card")\n  .addClass("is-ready")\n  .find(".title")\n  .text("Ready");\n\n$(".item").each(function (index) {\n  console.log(index, $(this).attr("data-id"));\n});\n\n$("li").filter(function () { return $(this).text() === "Go"; });'
      },
      {
        title: 'Events',
        body: 'The event methods are `on`, `off`, `one` and `trigger`. The handler receives the event and `this` is the element the handler was bound to, which is why jQuery code uses `$(this)` so often. Delegation is the useful pattern: bind on the parent and it works for the children that are added later.',
        code: '$(".list").on("click", ".row", function () {\n  const id = $(this).data("id");\n  select(id);\n});\n\n// .one runs only the first time\n$(".modal").one("show", function () { loadContent(); });\n\n// trigger a handler by hand\n$("#form").trigger("submit");'
      },
      {
        title: 'The DOM manipulation',
        body: 'The manipulation methods are `append`, `prepend`, `after`, `before`, `remove`, `empty` and `html`. `text` sets and reads the text, and `html` sets and reads the markup, which is the difference that matters: setting `html` with a value that came from a user is how a cross-site scripting bug happens.',
        code: '$("#list").append("<li>New</li>");\n$("#list").prepend("<li>First</li>");\n$(".row").remove();\n$("#list").empty();\n\n$("#title").text(userName);        // safe: the text is escaped\n$("#bio").html(userBio);          // not safe: the markup is parsed\n\n// to set markup you have built yourself:\n$("#list").append($("<li>").text("New"));'
      },
      {
        title: 'AJAX and the promise',
        body: 'The AJAX methods are `$.get`, `$.post`, `$.getJSON` and the general `$.ajax`. Each returns a promise, so the results can be chained with `then` and `done` and the errors caught with `fail`. The modern equivalent is `fetch`, which is built into the browser.',
        code: '$.getJSON("./api/tracks")\n  .done(function (data) {\n    render(data);\n  })\n  .fail(function (xhr, status, error) {\n    showError(error);\n  });\n\n$.ajax({\n  url: "./api/save",\n  method: "POST",\n  data: { title: "Go" },\n  dataType: "json"\n});\n\n// the modern equivalent:\nfetch("./api/tracks").then(r => r.json()).then(render);'
      }
    ],
    exam: 'Write a delegated click handler with jQuery, say the difference between text and html and why it matters, and name the jQuery equivalent of fetch.',
    outcome: 'You can read and maintain jQuery code, and you know when it is the wrong choice for something new.'
  },
  'Frontend · Browser APIs': {
    goal: 'Use what the browser gives you, without a framework.',
    material: [
      {
        title: 'The DOM',
        body: 'The DOM is the tree the browser builds from your HTML, and the modern methods to change it are `querySelector`, `querySelectorAll`, `createElement`, `append` and `remove`. The old `getElementById` and `innerHTML` still work, but `innerHTML` with a value from a user is how a script injection bug gets in.',
        code: 'const item = document.querySelector(".item");       // the first match\nconst all = document.querySelectorAll(".item");           // a NodeList\n\nconst el = document.createElement("li");\nel.textContent = "New item";       // safe\nel.classList.add("is-ready");\nel.setAttribute("data-id", "42");\n\ndocument.querySelector("#list").append(el);\nel.remove();'
      },
      {
        title: 'Storage',
        body: 'There are two storages in the browser. `localStorage` keeps its data for the whole origin, permanently, and `sessionStorage` keeps it for the tab. Both hold strings only, both are synchronous, and neither is a good place for anything secret. A value read back is always a string, so it needs parsing.',
        code: 'localStorage.setItem("theme", "dark");\nconst theme = localStorage.getItem("theme") || "light";\nlocalStorage.removeItem("theme");\n\n// objects have to be encoded\nlocalStorage.setItem("user", JSON.stringify({ id: 1 }));\nconst user = JSON.parse(localStorage.getItem("user"));\n\n// the storage event fires in other tabs\nwindow.addEventListener("storage", (e) => {\n  if (e.key === "theme") applyTheme(e.newValue);\n});'
      },
      {
        title: 'Fetch',
        body: '`fetch` asks the browser for a resource and gives a promise. The response arrives with the headers, and the body is read separately, as text, as JSON or as a blob. A fetch does not reject on a 404 or a 500, so the status has to be checked or the error is missed.',
        code: 'async function loadTracks() {\n  try {\n    const res = await fetch("./api/tracks", {\n      headers: { "Accept": "application/json" },\n      signal: AbortSignal.timeout(5000),\n    });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } catch (err) {\n    console.error("load failed", err);\n    return [];\n  }\n}'
      },
      {
        title: 'The observers',
        body: 'An observer watches for something and calls you when it happens. `IntersectionObserver` reports when an element scrolls into view, `MutationObserver` reports when the DOM changes, and `ResizeObserver` reports when an element changes size. They are much cheaper than polling with a timer, because the browser tells you when something happened.',
        code: 'const observer = new IntersectionObserver((entries) => {\n  entries.forEach((entry) => {\n    if (entry.isIntersecting) {\n      entry.target.classList.add("is-visible");\n      observer.unobserve(entry.target);\n    }\n  });\n}, { threshold: 0.2 });\n\ndocument.querySelectorAll(".card").forEach(el => observer.observe(el));'
      },
      {
        title: 'The timing and the layout',
        body: 'The `requestAnimationFrame` callback runs just before the next repaint, which is the right place to animate something. Reading a layout property such as `offsetHeight` forces the browser to calculate the layout, and doing that in a loop is slow, so the reads and the writes are kept apart. The `IntersectionObserver` is better than the old `scroll` event for the same reason.',
        code: 'function animate(el) {\n  requestAnimationFrame(() => {\n    el.style.transform = "translateY(0)";\n  });\n}\n\n// read first, then write\nconst height = el.offsetHeight;   // forces a layout\ne el.style.height = height + "px";   // then change it'
      },
      {
        title: 'The events and the clipboard',
        body: 'The `EventTarget` interface is the base of everything that raises events, and `addEventListener` with an options object can listen once, or listen during the capture phase. The clipboard API is permission based, and the permission has to be asked for inside a user gesture. The `navigator` object tells you about the connection and the device.',
        code: 'el.addEventListener("click", handler, { once: true });\nel.addEventListener("click", handler, { passive: true });   // no preventDefault\n\nawait navigator.clipboard.writeText(text);\n\nnavigator.onLine            true or false\nwindow.addEventListener("online", () => showBanner("Back online"));\nnavigator.hardwareConcurrency   the number of CPU cores'
      }
    ],
    exam: 'Write a fetch that checks the status and handles the failure, say what localStorage can and cannot hold, and name two observers.',
    outcome: 'You can build interactive behaviour with the browser\'s own APIs and no framework at all.'
  },
  'Frontend · Build tools': {
    goal: 'Set up a repeatable build and keep the code tidy.',
    material: [
      {
        title: 'The package manager',
        body: 'npm is the package manager that comes with Node, and it reads `package.json`. The `dependencies` are what the application needs to run and the `devDependencies` are what is only needed while building. A lock file records the exact version of every package, and committing it is what makes the build repeatable.',
        code: 'npm install express        add a dependency\nnpm install -D vitest      add a dev dependency\nnpm ci                       install exactly what the lock file says\nnpm run build                run the script in package.json\nnpm outdated                 what is behind\nnpm audit                    what has a known problem',
        chart: {
          kind: 'bar',
          title: 'The package managers',
          caption: 'They install the same packages; they differ in the lock file they write and in how they resolve a version.',
          data: [
            { label: 'npm', value: 1, color: '#f92672' },
            { label: 'pnpm', value: 1, color: '#95ffa4' },
            { label: 'yarn', value: 1, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The bundler',
        body: 'A bundler takes the modules you wrote and produces files the browser can load. Vite is the modern one: in development it serves the files as they are and does not bundle at all, and in production it bundles and minifies. The entry point and the output directory are named in the config file.',
        code: '// vite.config.js\nexport default {\n  build: {\n    outDir: "dist",\n    sourcemap: true,\n  },\n  server: {\n    proxy: { "/api": "http://localhost:3000" },\n  },\n};\n\nnpm run build   ->  dist/'
      },
      {
        title: 'The import map',
        body: 'An import map tells the browser where a bare specifier comes from, which is what lets you use a package name in the code without a bundler. The `imports` key maps the names, and the browser resolves them. This is how a page can use a library from a CDN with a proper import statement.',
        code: '<script type="importmap">\n{\n  "imports": {\n    "lodash": "https://cdn.jsdelivr.net/npm/lodash@4.17.21/+esm",\n    "date-fns/": "https://cdn.jsdelivr.net/npm/date-fns@3.6.0/"\n  }\n}\n</script>\n\n<script type="module">\n  import debounce from "lodash";\n</script>'
      },
      {
        title: 'The transpiler and the target',
        body: 'A transpiler turns newer syntax into older syntax so more browsers can run it. Babel was the original; esbuild and SWC are the fast ones, and most bundlers use one of them under the hood. The browser targets go in the config, and they decide which syntax is allowed and how much is transformed.',
        code: '// babel.config.json\n{\n  "presets": [\n    ["@babel/preset-env", { "targets": { "esmodules": true } }]\n  ]\n}\n\n// the result is still readable:\nconst add = (a, b) => a + b;   ->   function add(a, b) { return a + b; }'
      },
      {
        title: 'The linter and the formatter',
        body: 'A linter finds the problems the compiler will not: unused variables, unreachable code, a promise with no catch. A formatter fixes the layout so nobody argues about it. ESLint with the standard rules and Prettier are the usual pair, and both run in the editor as you type.',
        code: '// .eslintrc.json\n{\n  "extends": ["standard", "plugin:@typescript-eslint/recommended"],\n  "rules": {\n    "no-unused-vars": "warn",\n    "eqeqeq": ["error", "smart"]\n  }\n}\n\n// .prettierrc\n{ "semi": true, "singleQuote": true, "printWidth": 100 }\n\nnpx eslint . && npx prettier --check .'
      },
      {
        title: 'The scripts and the CI',
        body: 'The scripts in `package.json` are the commands everyone runs, and naming them the same way means the build works on a laptop and on a build server. A continuous integration pipeline runs the same commands on every push, which is what stops a broken build from reaching production.',
        code: '{\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "preview": "vite preview",\n    "lint": "eslint .",\n    "test": "vitest run"\n  }\n}\n\n# in CI:\nnpm ci\nnpm run lint\nnpm run test\nnpm run build'
      }
    ],
    exam: 'Say the difference between dependencies and devDependencies, name what a bundler does, and write the npm scripts for a project with a dev server and a build.',
    outcome: 'You can set up a build that anyone can repeat, and you know which command does what.'
  },
  'Frontend · Modern CSS': {
    goal: 'Use the CSS that is now in every browser.',
    material: [
      {
        title: 'Custom properties',
        body: 'A custom property is a value you name yourself, written with `--`, and it is inherited, so it can be set once at the root and read anywhere. Unlike a Sass variable, it is a real CSS value at runtime, which means it can be changed by JavaScript and it can be changed by a media query.',
        code: ':root {\n  --brand: #2563eb;\n  --surface: #ffffff;\n  --radius: 12px;\n  --space: 1rem;\n}\n\n.card {\n  background: var(--surface);\n  color: var(--brand);\n  border-radius: var(--radius);\n  padding: var(--space);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root { --surface: #0f172a; --brand: #93c5fd; }\n}',
        chart: {
          kind: 'bar',
          title: 'What a custom property buys you',
          caption: 'A custom property holds a value that can be changed at run time, and it is inherited by everything below it.',
          data: [
            { label: 'Reused', value: 1, color: '#95ffa4' },
            { label: 'Changed at run time', value: 1, color: '#65b2ff' },
            { label: 'Inherited', value: 1, color: '#ffb86c' },
            { label: 'Falls back', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Grid',
        body: 'CSS Grid lays out in two dimensions at once. The columns are named with `grid-template-columns`, and the rows with `grid-template-rows`. The `fr` unit is a share of the free space, `repeat()` writes a repeating pattern, and `minmax()` sets a floor and a ceiling. `auto-fit` with `minmax` is the responsive card grid without a single media query.',
        code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1rem;\n}\n\n/* named areas */\n.layout {\n  display: grid;\n  grid-template-areas:\n    "header header"\n    "sidebar main";\n  grid-template-columns: 240px 1fr;\n}\n.header { grid-area: header; }',
        video: {
          url: 'https://www.youtube.com/watch?v=EiNiSFIPIQE',
          title: 'Learn CSS grid — a 13 minute deep dive',
          author: 'Slaying The Dragon',
          caption: 'The two-axis layout that grid gives you, which flexbox cannot do.'
        }
      },
      {
        title: 'Flexbox',
        body: 'Flexbox lays out along one axis. The `flex-direction` picks the axis, `justify-content` places the items along it and `align-items` places them across it. The `flex` shorthand sets how much a child grows, shrinks and how big its base size is, and `gap` sets the space between the items.',
        code: '.row {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.child { flex: 1 1 0; }   /* grow 1, shrink 1, base 0 */\n.child-fixed { flex: 0 0 200px; }   /* do not grow or shrink */',
        video: {
          url: 'https://www.youtube.com/watch?v=phWxA89Dy94',
          title: 'Learn flexbox in 8 minutes',
          author: 'Slaying The Dragon',
          caption: 'The three properties that do most of the work, and the picture of the main and cross axes that makes them make sense.'
        }
      },
      {
        title: 'Nesting and the selector functions',
        body: 'CSS now has its own nesting, so the rules for a component can live together without a preprocessor. `:is()`, `:where()` and `:not()` take a list of selectors and make the stylesheets shorter and easier to read. `:where()` has no specificity of its own, which makes it the right one for a reset.',
        code: '.card {\n  padding: 1rem;\n\n  & .title { font-weight: 600; }\n  &.is-active { border-color: #2563eb; }\n}\n\nh1, h2, h3 { margin: 0; }\n:is(h1, h2, h3) { font-family: system-ui; }\n:where(button, input) { font: inherit; }\nbutton:not(:disabled) { cursor: pointer; }'
      },
      {
        title: 'The cascade layers and the container queries',
        body: 'A cascade layer is a named group of rules, and the last layer declared wins over the earlier ones regardless of the specificity inside them. That makes a reset safe to override. A container query asks about the size of the container rather than the screen, which is what a reusable component needs.',
        code: '@layer reset, base, components, utilities;\n\n@layer base {\n  h1 { margin: 0; }\n}\n\n@layer utilities {\n  .text-center { text-align: center; }\n}\n\n.card { container-type: inline-size; }\n@container (min-width: 400px) {\n  .card { grid-template-columns: 120px 1fr; }\n}'
      },
      {
        title: 'The modern colour and the logical properties',
        body: 'The colour functions now work in different spaces and can mix a colour with transparency without a separate variable. `color-mix()` blends two colours, and the relative colour syntax adjusts a colour from another one. The logical properties are `margin-inline` and `padding-block` rather than left and right, so the same rule works for a right to left language.',
        code: '.badge {\n  color: color-mix(in oklab, var(--brand), white 80%);\n  background: color-mix(in srgb, var(--brand) 15%, transparent);\n}\n\n.card {\n  margin-inline: 1rem;    /* left and right, whichever is logical */\n  padding-block: 0.5rem;  /* top and bottom */\n}'
      }
    ],
    exam: 'Write a responsive card grid with one CSS rule and no media query, and say what a custom property does that a Sass variable does not.',
    outcome: 'You can write modern CSS that does the layout work itself, with no preprocessor and few media queries.'
  },
  'Frontend · Forms': {
    goal: 'Build a form that works, validates and is accessible.',
    material: [
      {
        title: 'The parts',
        body: 'A form has an `action`, the URL that receives the data, and a `method`, which is `get` or `post`. Every control needs a `name`, because that is the key the value arrives under. The `id` and the `for` attribute of the label tie the label to the input, which is what makes clicking the label focus the field.',
        code: '<form action="/subscribe" method="post">\n  <label for="email">Email address</label>\n  <input id="email" name="email" type="email" required>\n\n  <label for="plan">Plan</label>\n  <select id="plan" name="plan">\n    <option value="free">Free</option>\n    <option value="pro" selected>Pro</option>\n  </select>\n\n  <button type="submit">Subscribe</button>\n</form>'
      },
      {
        title: 'The types',
        body: 'The `type` attribute decides what the browser offers: `text`, `email`, `number`, `tel`, `url`, `search`, `date`, `time`, `datetime-local`, `color`, `range`, `file`, `password` and `hidden`. The right type gives the right keyboard on a phone, the right validation for free, and the right picker for a date.',
        code: '<input type="email" name="email">\n<input type="number" name="qty" min="1" max="10" step="1">\n<input type="date" name="due">\n<input type="range" name="volume" min="0" max="100">\n<input type="file" name="doc" accept=".pdf,image/*">\n<input type="hidden" name="token" value="abc123">'
      },
      {
        title: 'The validation attributes',
        body: 'The browser validates before the form is sent, and the attributes are `required`, `min`, `max`, `minlength`, `maxlength`, `pattern` and `step`. `pattern` is a regular expression that the whole value has to match. The `novalidate` attribute on the form turns the browser validation off, which is what you do when you are writing your own messages.',
        code: '<input name="username"\n       required\n       minlength="3"\n       maxlength="20"\n       pattern="[A-Za-z0-9_]+"\n       title="Letters, digits and underscores only">\n\n<form novalidate>   <!-- the browser messages are off -->'
      },
      {
        title: 'The accessibility',
        body: 'Every control needs a label, and the label needs a `for` that matches the input `id`. Groups of related controls go in a `fieldset` with a `legend`. The error message is tied to the input with `aria-describedby` and the input is marked with `aria-invalid`, and the message itself has `role="alert"` so it is announced.',
        code: '<fieldset>\n  <legend>Shipping</legend>\n\n  <label for="city">City</label>\n  <input id="city" name="city"\n         aria-invalid="true"\n         aria-describedby="city-error">\n  <p id="city-error" role="alert">Enter a city name.</p>\n</fieldset>\n\n<button type="submit" aria-busy="false">Save</button>'
      },
      {
        title: 'Validating in JavaScript',
        body: 'The browser validation is good, but the messages are the browser\'s and they are in the browser\'s language. Doing it in JavaScript means the messages are yours, they are in your design and they are in your language. The `setCustomValidity` method attaches a message to a control and the `validity` object says what is wrong.',
        code: 'function validate(input) {\n  const value = input.value.trim();\n  input.setCustomValidity("");\n\n  if (!value) {\n    input.setCustomValidity("This field is required.");\n  } else if (!/^[^@]+@[^@]+\\.[^@]+$/.test(value)) {\n    input.setCustomValidity("Enter a valid email address.");\n  }\n\n  return input.checkValidity();\n}\n\ninput.addEventListener("input", () => input.setCustomValidity(""));'
      },
      {
        title: 'Submitting it',
        body: 'A plain form submit sends the data and the page reloads, which is the simplest thing that can happen and it works without any JavaScript. When you want to send it in the background, you take the submit event, prevent the default, gather the values and send them with `fetch`. The button is disabled while the request is in flight so it cannot be sent twice.',
        code: 'form.addEventListener("submit", async (event) => {\n  event.preventDefault();\n  const button = form.querySelector("button");\n  button.disabled = true;\n\n  try {\n    const res = await fetch(form.action, {\n      method: "POST",\n      body: new FormData(form),\n    });\n    if (!res.ok) throw new Error("Save failed");\n    showMessage("Saved.");\n  } finally {\n    button.disabled = false;\n  }\n});'
      }
    ],
    exam: 'Write a form with a label, a required field with a pattern, and an error message tied to the input, and say how the validation is done in JavaScript.',
    outcome: 'You can build a form that a screen reader can follow, a browser can check, and that works without JavaScript.'
  }
};
