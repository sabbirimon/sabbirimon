/**
 * The learning material for each lab chapter.
 *
 * The exercise brief says what to do. This module says what the chapter is
 * for, what the syntax looks like, how the exercise will be checked, and
 * what you will be able to do once it is done.
 *
 * The course shape — the chapter names, the topics, the level and the
 * estimated time — comes from the Codédex course pages:
 *   https://www.codedex.io/html  (free, beginner, about 25 hours)
 *   https://www.codedex.io/css   (free, beginner, about 20 hours)
 * The per-chapter material here is written for this site.
 *
 * House rules: every DOM access happens inside the init body; the helpers
 * below are pure so they can be tested under node.
 */

import { ADDED_CHAPTERS, JS_COURSE } from './lab-chapters-js.js';
import { renderChart } from './course-charts.js';
import { renderVideo } from './course-video.js';

export { JS_COURSE };

/** The HTML course as advertised on the Codédex course page. */
export const HTML_COURSE = {
  name: 'The Origins I: HTML',
  level: 'Beginner',
  hours: 'About 25 hours',
  free: true,
  topics: ['HTML fundamentals', 'HTML tags and elements', 'Web page structure', 'Forms and inputs', 'Semantic HTML'],
  outcome: 'Build websites, landing pages, portfolios, blogs and web forms from a blank file.',
  needs: 'No prior coding experience needed.'
};

/** The CSS course as advertised on the Codédex course page. */
export const CSS_COURSE = {
  name: 'The Origins II: CSS',
  level: 'Beginner',
  hours: 'About 20 hours',
  free: true,
  topics: ['CSS selectors and properties', 'Colors and fonts', 'Sizing and spacing', 'Layouts and positioning', 'Responsive design'],
  outcome: 'Style a page from scratch and lay it out so it works on a phone as well as a desktop.',
  needs: 'Some HTML is helpful, but the CSS chapters each explain the tags they use.'
};

/**
 * The chapter learning material.
 *
 * Every chapter carries the same four things:
 *
 *   goal       — what this chapter is for, in one sentence.
 *   material   — the study material: the syntax, written out, with the
 *                code shown next to what it means.
 *   exam       — how the exercise will be checked, so nothing is a
 *                surprise when the answer button says no.
 *   outcome    — what you can do afterwards.
 *
 * The chapter keys are matched against the `chapter` field of an exercise.
 */
export const CHAPTERS = {
  ...ADDED_CHAPTERS,
  'HTML · Form engineering': {
    goal:'Make data-entry constraints executable in the browser and keep controls labeled and submittable.',
    material:[
      {title:'Work from the boundaries',body:'Write down the smallest valid value, the largest valid value and an example between two allowed settings. On a number control, the step sequence starts at min when min is supplied.',code:'<label>Voltage <input type="number" name="volts" min="1" max="4" step="0.5" required></label>'},
      {title:'Describe an entire identifier',body:'An HTML pattern checks the entire text value. A character class limits which characters may appear. A quantifier repeats the preceding character or class. Required controls reject an empty value.',code:'<input name="code" type="text" pattern="[A-Z]{3}[0-9]{2}" required>'},
      {title:'Test ownership and submitted data',body:'A control outside a form can name its owner with the form attribute. The name determines the submitted key. Test an empty value, both inclusive bounds and a real leap date.',code:'<form id="schedule"></form>\n<label>Day <input form="schedule" name="day" type="date"></label>'}
    ],
    exam:'The checker parses your markup, changes the field through several boundary cases and calls the browser’s native constraint-validation API. It reads FormData to check submitted values.',
    outcome:'You can ship an accessible form whose acceptance rules and serialized values agree.'
  },
  /* -- HTML --------------------------------------------------------- */
  'HTML · Elements': {
    goal: 'Learn the elements a page is built from, and how to write them correctly.',
    material: [
      {
        title: 'An element has an opening tag, content and a closing tag',
        body: 'Most elements wrap something. The opening tag says what it is, the content is what is inside it, and the closing tag says where it ends.',
        code: '<p>Hello</p>\n│    │    └─ closing tag\n│    └──── content\n└───────── opening tag'
      },
      {
        title: 'Self-closing elements have no content',
        body: 'An image or a line break holds nothing, so it has no closing tag. In HTML5 the slash is optional.',
        code: '<img src="cat.png" alt="A cat">\n<br>'
      },
      {
        title: 'Attributes carry extra information',
        body: 'An attribute is a name and a value inside the opening tag. Some elements need them: an image needs a source, a link needs a destination.',
        code: '<a href="https://example.com" title="Example">Example</a>'
      },
      {
        title: 'Nesting follows the order you open them',
        body: 'Elements close in the reverse order they were opened. The inside one closes first.',
        code: '<div>\n  <p>\n    Text\n  </p>   <!-- p closes before div -->\n</div>'
      }
    ],
    exam: 'Your code is read as text and checked for the elements the exercise asks for. Text inside an HTML comment is ignored, so a commented-out placeholder does not count.',
    outcome: 'You can write a page out of elements without looking up a single tag.'
  },

  'HTML · Structure': {
    goal: 'Learn how the parts of a page fit together, from the outermost document to the smallest box.',
    material: [
      {
        title: 'Every page starts the same way',
        body: 'The document type comes first, then the html element. Everything you can see sits inside the body.',
        code: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>The page</title>\n  </head>\n  <body>\n    <h1>The page</h1>\n  </body>\n</html>'
      },
      {
        title: 'Head and body are different jobs',
        body: 'The head holds information about the page: its title, its character set, links to stylesheets. The body holds the content itself.',
        code: '<head>…</head>   <!-- about the page -->\n<body>…</body>   <!-- the page -->'
      },
      {
        title: 'Comments explain, they do not show',
        body: 'A comment is written with angle brackets and an exclamation mark. It is invisible on the page and it is ignored by the checker.',
        code: '<!-- this is a note for the next person -->'
      },
      {
        title: 'The language is declared once',
        body: 'The lang attribute on the html element tells screen readers and search engines which language the page is in.',
        code: '<html lang="en">'
      }
    ],
    exam: 'The checker looks for the structural elements the exercise names — the doctype, the head, the title, the body — and for the nesting order between them.',
    outcome: 'You can lay out a whole document and know which part of it goes where.'
  },

  'HTML · Forms': {
    goal: 'Learn how a page collects information from a person filling it in.',
    material: [
      {
        title: 'A form holds the controls and says where to send them',
        body: 'The action is the address the data goes to and the method is how it travels. Get is for reading, post for sending.',
        code: '<form action="/subscribe" method="post">\n  <input name="email">\n  <button>Subscribe</button>\n</form>'
      },
      {
        title: 'Every input needs a label',
        body: 'A label tells the reader what to type, and clicking it puts the cursor in the field. The for attribute links it to the input by id.',
        code: '<label for="email">Email</label>\n<input id="email" name="email" type="email">'
      },
      {
        title: 'The type decides what is accepted',
        body: 'type="email" and type="number" give the browser a hint, and type="checkbox" gives a box that can be ticked.',
        code: '<input type="email">\n<input type="number">\n<input type="checkbox">'
      },
      {
        title: 'A button inside a form submits it',
        body: 'The type attribute says which kind of button it is: submit sends the form, button does nothing on its own.',
        code: '<button type="submit">Send</button>\n<button type="button">Just a button</button>'
      }
    ],
    exam: 'The checker confirms that the form, the inputs and their labels are all present, and that each label is tied to the control it names.',
    outcome: 'You can build a form that a person can actually fill in and understand.'
  },

  'HTML · Semantic HTML': {
    goal: 'Learn to use the element that says what the content means, not just what it looks like.',
    material: [
      {
        title: 'Meaning is the whole point',
        body: 'A search engine and a screen reader both read the markup, not the picture. The right element is the accessible one.',
        code: '<!-- says nothing -->\n<div class="heading">Title</div>\n\n<!-- says everything -->\n<h1>Title</h1>'
      },
      {
        title: 'Landmarks name the regions of a page',
        body: 'header, nav, main, article, section, aside and footer tell a reader what kind of content they have reached.',
        code: '<header>…</header>\n<nav>…</nav>\n<main>\n  <article>…</article>\n</main>\n<footer>…</footer>'
      },
      {
        title: 'One main per page',
        body: 'A main holds the content unique to that page. There should be exactly one, because it is what a screen reader jumps to.',
        code: '<main>…</main>'
      },
      {
        title: 'Figures and captions travel together',
        body: 'A figure wraps an image with its caption, so the caption stays attached when the page is read aloud.',
        code: '<figure>\n  <img src="chart.png" alt="Sales by quarter">\n  <figcaption>Sales by quarter</figcaption>\n</figure>'
      }
    ],
    exam: 'The checker looks for the landmark elements the exercise names and checks that they are used in a sensible order.',
    outcome: 'You can mark up a page so that it reads correctly with your eyes closed.'
  },

  /* -- CSS ---------------------------------------------------------- */
  'CSS · Selectors': {
    goal: 'Learn how to pick out the exact elements you want to change.',
    material: [
      {
        title: 'A selector picks, a declaration sets',
        body: 'Every rule has two halves: the selector says what to change, and the declarations say what to change it to.',
        code: 'h1 {          /* selector */\n  color: red; /* declaration */\n}'
      },
      {
        title: 'The three basic selectors',
        body: 'A tag name picks every element of that tag, a class picks everything with that class, and an id picks the one element with that id.',
        code: 'p { }        /* by tag */\n.intro { }  /* by class */\n#lead { }    /* by id */'
      },
      {
        title: 'Classes are for reuse, ids are for one',
        body: 'You can give an element several classes, and the same class to many elements. An id has to be unique on the page.',
        code: '<p class="intro lead">Both classes apply.</p>'
      },
      {
        title: 'You can narrow a selector down',
        body: 'A class after a tag means "a p that also has this class". A class after a parent means "this class inside that parent".',
        code: 'p.intro { }   /* a p with the class */\n.card .intro { } /* intro inside card */'
      }
    ],
    exam: 'Your stylesheet is read as text. The checker looks for the selector the exercise asks for and for the property it wants on that selector.',
    outcome: 'You can change exactly the elements you mean and nothing else.'
  },

  'CSS · Properties': {
    goal: 'Learn the properties that decide how a piece of content looks.',
    material: [
      {
        title: 'A property has a value',
        body: 'The property names the thing, the value gives the setting. The value can be a word, a number, a colour or a measurement.',
        code: 'p {\n  color: #14adff;\n  font-size: 18px;\n  font-family: system-ui, sans-serif;\n}'
      },
      {
        title: 'Colours come in several forms',
        body: 'A hex code, a named colour, or rgb with an alpha channel for transparency. The alpha is the fourth number, from 0 to 1.',
        code: 'color: tomato;\ncolor: #14adff;\ncolor: rgba(20, 173, 255, .4);'
      },
      {
        title: 'Sizes need units',
        body: 'A bare number is almost always wrong for a length. Pixels are fixed, percentages follow the parent, and rem follows the root font size.',
        code: 'width: 200px;\nwidth: 60%;\nfont-size: 1.25rem;'
      },
      {
        title: 'The last rule wins',
        body: 'When two rules pick the same element and the same property, the one written later takes effect, unless the other is more specific.',
        code: 'p { color: red; }\np { color: blue; }  /* blue */',
        chart: {
          kind: 'bar',
          title: 'The order of the cascade',
          caption: 'Later rules win, but only when they are equally specific. That is where the !important habit starts.',
          data: [
            { label: 'Origin and importance', value: 1, color: '#f92672' },
            { label: 'Specificity', value: 1, color: '#ffb86c' },
            { label: 'Source order', value: 1, color: '#95ffa4' }
          ]
        }
      }
    ],
    exam: 'The checker looks for the property the exercise names, anywhere in the stylesheet, and for the selector it should sit on.',
    outcome: 'You can set the look of a page with the properties, and know why a change did not take.'
  },

  'CSS · Box Model': {
    goal: 'Learn how every element is a box, and how that box takes up space.',
    material: [
      {
        title: 'Four layers, from the inside out',
        body: 'Content is in the middle. Padding is inside the border, border is the line itself, and margin is the space outside it all.',
        code: '┌─ margin ────────────┐\n│ ┌─ border ─────────┐ │\n│ │ ┌─ padding ────┐ │ │\n│ │ │   content    │ │ │\n│ │ └───────────────┘ │ │\n│ └───────────────────┘ │\n└───────────────────────┘'
      },
      {
        title: 'Padding and margin are not the same',
        body: 'Padding is inside the border and takes the background with it. Margin is outside and is always transparent.',
        code: '.card {\n  padding: 12px;   /* inside */\n  margin: 0 0 16px; /* outside */\n}'
      },
      {
        title: 'Margins collapse',
        body: 'Two margins next to each other do not add up. They collapse into the larger of the two.',
        code: '.a { margin-bottom: 20px; }\n.b { margin-top: 10px; }\n/* the gap between them is 20px, not 30px */'
      },
      {
        title: 'The box model can be changed',
        body: 'By default padding and border sit outside the width you set. border-box makes the width include them, which is what you usually want.',
        code: '* { box-sizing: border-box; }',
        chart: {
          kind: 'meters',
          title: 'What goes into the box',
          caption: 'The width you set is the content box unless you change the box sizing, which is why padding makes the element grow.',
          data: [
            { label: 'Content', value: 200, max: 400, color: '#65b2ff' },
            { label: 'Padding', value: 40, max: 400, color: '#95ffa4' },
            { label: 'Border', value: 4, max: 400, color: '#ffb86c' },
            { label: 'Margin', value: 40, max: 400, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'The checker looks for the box property the exercise asks for — padding, margin, border — on the selector it names.',
    outcome: 'You can control exactly how much room an element takes and why two boxes are not the size you expected.'
  },

  'CSS · Layout': {
    goal: 'Learn how to arrange blocks of content side by side and on top of each other.',
    material: [
      {
        title: 'Display decides how a box behaves',
        body: 'block takes a whole line and stacks. inline flows inside a sentence. inline-block does both. flex and grid arrange their children.',
        code: '.card { display: block; }\n.label { display: inline; }\n.tile { display: inline-block; }',
        chart: {
          kind: 'bar',
          title: 'The display values you will use',
          caption: 'The value decides how the box is laid out and whether the children can sit beside it.',
          data: [
            { label: 'block', value: 1, color: '#65b2ff' },
            { label: 'inline', value: 1, color: '#95ffa4' },
            { label: 'inline-block', value: 1, color: '#ffb86c' },
            { label: 'flex', value: 1, color: '#b9a6ff' },
            { label: 'grid', value: 1, color: '#63f2f1' },
            { label: 'none', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The normal flow is the default',
        body: 'Without any display changes, block-level elements stack from top to bottom in the order they are written.',
        code: '/* three divs stack automatically */'
      },
      {
        title: 'Centring is a box problem',
        body: 'A block with a fixed width centres with auto margins on both sides.',
        code: '.box {\n  width: 400px;\n  margin: 0 auto;\n}'
      },
      {
        title: 'Position takes a box out of the flow',
        body: 'relative nudges a box without moving anything else. absolute takes it out and positions it against the nearest positioned ancestor.',
        code: '.badge { position: relative; top: -2px; }\n.overlay { position: absolute; inset: 0; }'
      }
    ],
    exam: 'The checker looks for the layout property the exercise names — display, position, width — and for the selector it should sit on.',
    outcome: 'You can place things where you want them and know why they went there.'
  },

  'CSS · Flexbox': {
    goal: 'Learn to lay content out in a row or a column and control the space between them.',
    material: [
      {
        title: 'The parent is the flex container',
        body: 'Setting display: flex on an element makes it the container, and its direct children become the flex items.',
        code: '.row {\n  display: flex;\n  gap: 16px;\n}',
        chart: {
          kind: 'bar',
          title: 'The flexbox properties',
          caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
          data: [
            { label: 'flex-direction', value: 1, color: '#65b2ff' },
            { label: 'justify-content', value: 1, color: '#95ffa4' },
            { label: 'align-items', value: 1, color: '#ffb86c' },
            { label: 'flex', value: 1, color: '#b9a6ff' },
            { label: 'gap', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Direction decides which way it flows',
        body: 'row goes across, column goes down. row-reverse and column-reverse flip the order.',
        code: '.row { display: flex; flex-direction: row; }\n.stack { display: flex; flex-direction: column; }'
      },
      {
        title: 'The main axis is where the items go',
        body: 'justify-content arranges them along the main axis, and align-items arranges them across it.',
        code: '.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}'
      },
      {
        title: 'Grow, shrink and basis share one line',
        body: 'flex: 1 1 0 means every item gets an equal share and can grow and shrink. It is the shorthand for the three separate properties.',
        code: '.item { flex: 1 1 0; }',
        chart: {
          kind: 'bar',
          title: 'The flexbox properties',
          caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
          data: [
            { label: 'flex-direction', value: 1, color: '#65b2ff' },
            { label: 'justify-content', value: 1, color: '#95ffa4' },
            { label: 'align-items', value: 1, color: '#ffb86c' },
            { label: 'flex', value: 1, color: '#b9a6ff' },
            { label: 'gap', value: 1, color: '#63f2f1' }
          ]
        }
      }
    ],
    exam: 'The checker looks for display: flex on the container the exercise names, and for the direction or spacing property it asks for.',
    outcome: 'You can build a row of cards, a sidebar, or a centred column without a single float.'
  },

  /* -- The built-in taster course ------------------------------------- */
  'Markup basics': {
    goal: 'Meet the three languages a web page is built from, and write your first elements.',
    material: [
      {
        title: 'HTML, CSS and JavaScript do three different jobs',
        body: 'HTML says what the content is. CSS says how it looks. JavaScript says what happens when it is touched. A page needs all three.',
        code: '<!-- HTML: what it is -->\n<h1>Hello</h1>\n\n/* CSS: how it looks */\nh1 { color: gold; }\n\n// JavaScript: what it does\nconsole.log("hello");'
      },
      {
        title: 'The preview is the real page',
        body: 'Whatever you write in the editor is turned into a page on the right. It is the same code a browser would run.',
        code: '<h1>Hello</h1>'
      },
      {
        title: 'A tag has an opening and a closing',
        body: 'Most elements come in a pair: the opening tag says what starts and the closing tag says where it stops. Some, like the image and the line break, are empty and have no closing tag at all.',
        code: '<p>The opening tag starts it.</p>\n\n<img src="cat.png" alt="A cat">\n<br>\n<input type="text">'
      },
      {
        title: 'The attributes',
        body: 'An attribute is extra information on a tag, written as name and value inside the tag. The `href` of a link, the `src` of an image and the `class` of any element are all attributes.',
        code: '<a href="https://example.com">Example</a>\n<img src="cat.png" alt="A cat" width="200">\n<div class="card wide">...</div>'
      },
      {
        title: 'The document structure',
        body: 'Every page has the same skeleton: the doctype, the html element, the head with its metadata, and the body with the content. The browser builds a tree from it, and that tree is the DOM.',
        code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>'
      },
      {
        title: 'The head and the body',
        body: 'The head holds what the browser needs to know about the page and nobody sees: the title, the character set, the stylesheet link. The body holds what the visitor sees.',
        code: '<head>\n  <title>Notes</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <main>\n    <h1>Notes</h1>\n  </main>\n</body>'
      },
      {
        title: 'The headings and the paragraph',
        body: 'The headings are h1 to h6 and they describe the structure of the document rather than the size of the text. A paragraph is a block of text, and the browser gives it space above and below by default.',
        code: '<h1>The page title</h1>\n<h2>The first section</h2>\n<h3>A subsection</h3>\n\n<p>A paragraph of text. The browser puts space above and below it.</p>'
      },
      {
        title: 'The link',
        body: 'A link is an anchor with an `href`. The text between the tags is what the visitor sees, and the address is what the browser goes to. An absolute address starts with the scheme; a relative one starts with a slash.',
        code: '<a href="https://example.com">An external site</a>\n<a href="/about">A page on this site</a>\n<a href="notes.html">A page next to this one</a>\n<a href="#section">A place on this page</a>'
      },
      {
        title: 'The image',
        body: 'An image is an empty element with a source and an alt. The alt text is what a screen reader reads and what shows if the image fails, so it describes the content rather than naming the file.',
        code: '<img src="cat.jpg" alt="A cat asleep on a keyboard">\n\n<img src="logo.svg" alt="IMON" width="120" height="40" loading="lazy">'
      },
      {
        title: 'The list',
        body: 'An unordered list is a set of items with no order and an ordered list is one with an order. The list element holds the items and each item is its own element, which is what lets you style them separately.',
        code: '<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>\n\n<ol>\n  <li>Boil the water</li>\n  <li>Add the tea</li>\n</ol>'
      },
      {
        title: 'The comment',
        body: 'An HTML comment is not shown and is not run. It is for the reader of the source, and it is the right place to explain why a piece of markup is the way it is.',
        code: '<!-- the banner sits above the fold on every page -->\n<header class="banner">...</header>\n\n<!--[if IE]>\n  <p>Please use a modern browser.</p>\n<![endif]-->'
      },
      {
        title: 'The table',
        body: 'A table is rows and cells. The `th` cell is a header and `thead` and `tbody` group the rows, and using them is what lets a screen reader read the table properly.',
        code: '<table>\n  <thead>\n    <tr><th>Name</th><th>Count</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Milk</td><td>3</td></tr>\n  </tbody>\n</table>'
      },
      {
        title: 'The form',
        body: 'A form collects input and sends it. Each control has a name, and the name is what the server receives — the visible label is separate, which is why every input needs an id and a matching label.',
        code: '<form action="/subscribe" method="post">\n  <label for="email">Email</label>\n  <input type="email" id="email" name="email" required>\n\n  <button type="submit">Subscribe</button>\n</form>'
      },
      {
        title: 'How the browser reads it',
        body: 'The browser parses the HTML into a tree, and that tree is what CSS styles and JavaScript changes. Reading the page in the developer tools shows you that tree, and it is the fastest way to see what the browser actually made of your markup.',
        code: '// in the console\ndocument.body.innerHTML\ndocument.querySelectorAll("li").length\n\n// and in the Elements panel, the tree is the HTML you wrote'
      }
    ],
    exam: 'Your code is read as text and checked for the elements or properties the exercise names. Press Run to see the result, then Check answer to have it marked.',
    outcome: 'You can write a small page from scratch and understand every line of it.'
  },

  'Styling basics': {
    goal: 'Learn to decide how a page looks, one CSS rule at a time.',
    material: [
      {
        title: 'A rule is a selector and declarations',
        body: 'The selector picks the elements, the declarations say what to change.',
        code: 'h1 {\n  color: blue;\n}'
      },
      {
        title: 'One rule, many parts',
        body: 'A selector can list several elements at once, so one rule can style them all the same.',
        code: 'h1, h2, p {\n  color: blue;\n}'
      },
      {
        title: 'Where the CSS goes',
        body: 'CSS goes in three places: in a file linked from the head, in a style block in the head, or inline on an element. The file is the right answer for almost everything, and the inline one is for the single value that has to change.',
        code: '<!-- a file -->\n<link rel="stylesheet" href="style.css">\n\n<!-- a block -->\n<style>\n  body { font-family: system-ui, sans-serif; }\n</style>\n\n<!-- inline, for one value -->\n<p style="color: red">This one only</p>'
      },
      {
        title: 'The class selector',
        body: 'A class is written with a dot and picks every element that has that class. Classes are the main way to style things, because a class is a name you choose rather than a name the HTML already has.',
        code: '.card {\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  padding: 16px;\n}\n\n<div class="card">...</div>\n<div class="card wide">...</div>'
      },
      {
        title: 'The id selector',
        body: 'An id is written with a hash and it must be unique on the page. The specificity of an id is higher than a class, which is why it is a poor choice for styling and a good one for a target in JavaScript.',
        code: '#header {\n  background: #111;\n}\n\n<header id="header">...</header>\n\n// and in JavaScript\ndocument.getElementById("header")'
      },
      {
        title: 'The box model',
        body: 'Every element is a box with the content in the middle and the padding, the border and the margin around it. The width you set is the width of the content unless you change the box-sizing, and that one line saves an afternoon of maths.',
        code: '* {\n  box-sizing: border-box;\n}\n\n.card {\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #ccc;\n  margin: 16px;\n}'
      },
      {
        title: 'The units',
        body: 'Pixels are fixed, and everything else is relative to something. The `rem` is relative to the root font size, the `em` to the font size of the element itself, and the percentages to the parent.',
        code: 'font-size: 16px;\npadding: 1rem;      /* 16px by default */\nmargin: 2em;       /* twice this element\'s font size */\nwidth: 50%;        /* half the parent */\nwidth: 50vw;       /* half the viewport width */'
      },
      {
        title: 'The colours',
        body: 'A colour can be a name, a hex code, a function with red, green and blue, or a function with hue, saturation and lightness. The hex and the rgb function are the ones you will use most.',
        code: 'color: red;\ncolor: #1a2b3c;\ncolor: rgb(26, 43, 60);\ncolor: rgba(26, 43, 60, 0.5);\ncolor: hsl(210, 45%, 17%);\n\n/* and the transparent one, which is not the same as none */\nbackground: transparent;'
      },
      {
        title: 'The inheritance',
        body: 'A property set on a parent is inherited by the children unless a child sets its own. Most text properties inherit; most box properties do not, which is why `margin` on the body does not move every button on the page.',
        code: 'body {\n  font-family: system-ui, sans-serif;\n  color: #222;\n}\n\n/* inherited by everything: */\nh1 { }\n\n/* NOT inherited, set on every button: */\nbutton { margin: 0; padding: 8px 12px; }'
      },
      {
        title: 'The specificity',
        body: 'When two rules set the same property, the more specific one wins. The order of specificity is: inline style, then id, then class and attribute, then element name, then the universal selector. Two rules of equal specificity are decided by which comes later.',
        code: '/* specificity: 0-1-0 */\n.card { color: blue; }\n\n/* specificity: 1-0-0, this wins */\n#header { color: red; }\n\n/* specificity: 0-0-1, this loses to both */\np { color: green; }'
      },
      {
        title: 'The cascade and the order',
        body: 'The cascade is the whole rule: for every property, the browser collects every rule that sets it, sorts by specificity, and applies the winner. When the specificity is equal, the last rule in the file wins, which is why the order of your stylesheet matters.',
        code: '.btn { color: blue; }\n.btn { color: red; }   /* red wins, same specificity */\n\n/* and the safe way to win on purpose */\n.btn.primary { color: blue; }   /* specificity 0-2-0 */'
      },
      {
        title: 'The pseudo-classes',
        body: 'A pseudo-class styles an element in a particular state. The link one is the classic: `a:link` is an unvisited link and `a:visited` is a visited one, and they are the only two a browser lets you style differently.',
        code: 'a:link { color: blue; }\na:visited { color: purple; }\na:hover { color: red; }\na:active { color: green; }\n\nbutton:focus { outline: 2px solid gold; }\ninput:focus { border-color: blue; }'
      },
      {
        title: 'The pseudo-elements',
        body: 'A pseudo-element styles a part of an element that is not an element of its own. The `::before` and `::after` are the common ones, and they can hold content as well as style.',
        code: 'p::before {\n  content: "→ ";\n}\n\nli::marker {\n  color: #999;\n}\n\ninput::placeholder {\n  color: #aaa;\n}'
      },
      {
        title: 'The descendant and the child',
        body: 'A space between two selectors means any descendant. The `>` means a direct child. The difference matters as soon as the markup has any nesting at all.',
        code: '.card p { margin: 0; }        /* any p inside a card */\n.card > p { margin: 0; }       /* only a direct child */\n\n.card p span { color: grey; }  /* a span inside a p inside a card */'
      },
      {
        title: 'The media query',
        body: 'A media query applies the rules inside it only when the condition holds. It is how one stylesheet serves the phone and the desktop, and the breakpoint is the width where the layout has to change.',
        code: '@media (max-width: 600px) {\n  .card { width: 100%; }\n}\n\n@media (min-width: 601px) {\n  .card { width: 50%; }\n}\n\n@media print { .nav { display: none; } }'
      },
      {
        title: 'The custom property',
        body: 'A custom property is a name you define and use anywhere, which is how a set of colours or a spacing scale is written down once. The `var()` with a fallback is what keeps the page working if the variable is not set.',
        code: ':root {\n  --brand: #2563eb;\n  --space: 16px;\n  --radius: 8px;\n}\n\n.btn {\n  background: var(--brand);\n  padding: var(--space);\n  border-radius: var(--radius, 4px);\n}'
      },
      {
        title: 'The layout properties',
        body: 'The four that decide where things sit: `display` decides what kind of box it is, `position` takes it out of the flow, `margin` and `padding` move it, and `width` and `height` size it.',
        code: '.box {\n  display: flex;\n  position: relative;\n  margin: 16px auto;\n  padding: 12px;\n  width: 300px;\n  height: 200px;\n}'
      },
      {
        title: 'The display property',
        body: 'Display is the first decision in any layout. `block` stacks and takes the full width, `inline` flows with the text, `inline-block` does both, and `flex` and `grid` arrange the children.',
        code: '.a { display: block; }\n.b { display: inline; }\n.c { display: inline-block; }\n.d { display: flex; }\n.e { display: grid; }\n.f { display: none; }'
      },
      {
        title: 'The hover and the focus',
        body: 'A page is used with a mouse and with a keyboard, and the styles have to cover both. A button that only reacts to `:hover` is unusable with a keyboard, and the focus outline is how a keyboard user knows where they are.',
        code: '.btn:hover { background: #1d4ed8; }\n.btn:focus-visible { outline: 2px solid #111; }\n\n/* never remove the outline without replacing it */\n/* outline: none;   <- this is the bug */'
      },
      {
        title: 'Reading the computed style',
        body: 'When a rule is not doing what you expected, the developer tools show the computed value — what the browser actually ended up with, after the cascade, the inheritance and the defaults.',
        code: '// in the console\ngetComputedStyle(document.querySelector("h1")).color\ngetComputedStyle(document.querySelector("h1")).fontSize\n\n// and in the Styles panel, the crossed-out rule is the one that lost'
      }
    ],
    exam: 'The checker looks for the property the exercise asks for and for the selector it should sit on.',
    outcome: 'You can change the colour, the spacing and the box around any part of a page.'
  },

  'Logic basics': {
    goal: 'Learn to make the page do something, with values, conditions and loops.',
    material: [
      {
        title: 'A variable names a value',
        body: 'const says the name will not change, let says it might. The name lets you use the value again later.',
        code: 'const score = 42;\nconsole.log(score);'
      },
      {
        title: 'An if statement picks a path',
        body: 'When the condition is true the first block runs, otherwise the else does.',
        code: 'if (score > 50) {\n  console.log("big");\n} else {\n  console.log("small");\n}'
      },
      {
        title: 'A loop repeats a block',
        body: 'A for loop counts. The condition says when to stop.',
        code: 'for (let i = 0; i < 5; i++) {\n  console.log("tick");\n}'
      },
      {
        title: 'A function takes an input and gives an answer',
        body: 'return sends the answer back to whoever called the function.',
        code: 'function double(n) {\n  return n * 2;\n}\nconsole.log(double(21));'
      }
    ],
    exam: 'The checker reads your script as text and looks for the constructs the exercise names: the variable, the condition, the loop or the function.',
    outcome: 'You can store values, choose between paths and repeat work, which is most of what a script does.'
  },

  /* -- The freeform challenges --------------------------------------- */
  'Challenges · Freeform': {
    goal: 'Put everything together on a page of your own design.',
    material: [
      {
        title: 'These are freeform',
        body: 'There is no single right answer. The checker looks for the elements and properties the challenge names, and leaves the rest of the design to you.',
        code: '<!-- build the page however you like -->'
      },
      {
        title: 'Look at the preview as you go',
        body: 'The preview updates as you type. Use it to check that what you built is what you meant.',
        code: '<!-- press Run to refresh it -->'
      },
      {
        title: 'How the checker works',
        body: 'The checker reads the HTML and the CSS you wrote and looks for the things the challenge names. It looks for the element by its tag, class or id, then for the property inside it. It does not care how you spell the layout or which colours you chose.',
        code: '<!-- the challenge asks for a card with a title and a price -->\n<article class="card">\n  <h2>Product name</h2>\n  <p class="price">120</p>\n</article>\n\n/* the checker looks for .card, then h2 inside it,\n   then .price inside it */'
      },
      {
        title: 'Start with the structure',
        body: 'Write the markup before the styling. Get the elements and the nesting right while it is still plain, then add the appearance. Changing the structure later is much harder once the CSS depends on it.',
        code: '<!-- structure first -->\n<header>\n  <nav>...</nav>\n</header>\n<main>\n  <section>...</section>\n</main>\n<footer>...</footer>\n\n<!-- styling second -->'
      },
      {
        title: 'Name your classes',
        body: 'A class that says what the thing is beats a class that says what it looks like. `.price` survives a redesign; `.grey-box` becomes a lie the day the box turns blue.',
        code: '/* survives a redesign */\n.price { color: #111; font-weight: 600; }\n\n/* becomes a lie the day the colour changes */\n.dark-text { color: #111; font-weight: 600; }'
      },
      {
        title: 'The layout is a choice',
        body: 'For a row of cards the usual answer is flexbox or grid. Grid when the columns should line up across several rows, flexbox when there is one row that should wrap.',
        code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n/* or, for one wrapping row */\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.cards > * { flex: 1 1 16rem; }'
      },
      {
        title: 'Make it work on a phone',
        body: 'Most of the reading happens on a phone. A fixed width is the mistake that breaks the page. Use relative units and let the layout respond.',
        code: '/* this overflows on a phone */\n.card { width: 900px; }\n\n/* this fits */\n.card { width: min(28rem, 100%); }'
      },
      {
        title: 'Spacing has a system',
        body: 'Pick one scale and use it everywhere — a doubling scale is the easiest to keep consistent. Then every gap in the page is one of a handful of values instead of something invented each time.',
        code: ':root {\n  --space-1: 0.25rem;\n  --space-2: 0.5rem;\n  --space-3: 1rem;\n  --space-4: 2rem;\n}\n\n.card {\n  padding: var(--space-3);\n  gap: var(--space-2);\n}'
      },
      {
        title: 'Accessible by default',
        body: 'Use the element that already means what you mean: a button for an action, a link for a place. Give every image an alt text. Label every form control. These are the checks the browser and screen readers rely on.',
        code: '<a href="/about">About us</a>\n<button type="button">Save</button>\n\n<img src="cat.jpg" alt="A cat asleep on a keyboard">\n\n<label for="email">Email</label>\n<input id="email" type="email">'
      },
      {
        title: 'Check it in the console',
        body: 'The browser console tells you about mistakes the page swallows. A red line there is the fastest way to find a typo in a selector or a missing brace.',
        code: 'document.querySelector(".card")\n// null means the element was not found\n\ndocument.querySelectorAll("p").length\n// 0 means the selector matched nothing'
      },
      {
        title: 'Check it on a narrow screen',
        body: 'Use the device toolbar in the browser developer tools, or just make the window narrow. The preview is usually not the only place the page will be seen.',
        code: '/* devtools: Ctrl+Shift+M  /  Cmd+Shift+M */'
      },
      {
        title: 'Read it back',
        body: 'When you are done, read the page top to bottom as a reader would. The last problems are usually obvious in the markup and invisible while you are still building.',
        code: '<!-- read it as a reader, not as an author -->'
      }
    ],
    exam: 'The checker confirms the required elements and properties are present. Layout, colour and wording are yours to decide.',
    outcome: 'You can build a whole page to a brief, which is what the job actually is.'
  },

  'JavaScript · The Basics': {
    goal: 'Learn the core of JavaScript: values, variables, functions and the way it reaches into the page.',
    material: [
      {
        title: 'Values and variables',
        body: 'A variable gives a value a name. const is the default for a name that will not change.',
        code: 'const name = "Imon";\nlet count = 0;'
      },
      {
        title: 'Functions do work and hand back an answer',
        body: 'Parameters go in, return comes out.',
        code: 'function greet(name) {\n  return `Hello ${name}`;\n}'
      },
      {
        title: 'The DOM is the page as objects',
        body: 'querySelector finds an element by a CSS selector. Its text can be read and written.',
        code: 'const h1 = document.querySelector("h1");\nh1.textContent = "New title";'
      },
      {
        title: 'Events are the page talking back',
        body: 'addEventListener waits for something to happen and runs your code when it does.',
        code: 'button.addEventListener("click", () => {\n  console.log("clicked");\n});'
      },
      {
        title: 'Arrays hold lists, objects hold pairs',
        body: 'An array is indexed from zero. An object is looked up by key.',
        code: 'const fruits = ["apple", "pear"];\nconst user = { name: "Imon", level: 2 };'
      }
    ],
    exam: 'The checker reads your script as text and looks for the constructs the exercise names — the variable, the function, the selector, the event.',
    outcome: 'You can reach into a page and change it in response to what a person does.'
  },

  'JavaScript · Quiz': {
    goal: 'Check what you know about the words JavaScript uses. Twenty-five questions, one topic at a time, and an answer that explains itself when you get it wrong.',
    material: [
      {
        title: 'The topics this chapter covers',
        body: 'The questions follow the order a beginner meets the language: the syntax first, then the data it holds, then the things you can do with it.',
        code: 'Syntax & comments\nVariables & types\nOperators\nStrings\nArrays\nObjects\nFunctions\nConditions & loops'
      },
      {
        title: 'How the questions are marked',
        body: 'You pick one of four answers. A wrong answer shows you the right one and why, and you can try the question again — so a mistake costs you nothing but the time to read it.',
        code: 'const total = 42;\n// typeof total is "number"'
      },
      {
        title: 'Further reading',
        body: 'Use the JavaScript quiz in this workbench to review values, functions and control flow. Each answer includes an explanation.',
        code: 'const doubled = [2, 3].map(n => n * 2);'
      },
      {
        title: 'Syntax and comments',
        body: 'A statement ends at a semicolon or a line break. A block is wrapped in braces. A comment runs to the end of the line, or to the matching closer for a block comment.',
        code: '// one line\n/* many\n   lines */\n\nconst x = 1;\nif (x > 0) {\n  console.log("positive");\n}'
      },
      {
        title: 'The declaration keywords',
        body: 'const cannot be reassigned. let can be. var is the old one — it is function-scoped rather than block-scoped, and it allows redeclaration, which is why it is avoided in modern code.',
        code: 'const a = 1;   // cannot be reassigned\nlet b = 2;     // can be reassigned\n// var c = 3;   // old, function-scoped, avoid'
      },
      {
        title: 'The seven primitive types',
        body: 'JavaScript has seven primitive types: string, number, boolean, null, undefined, symbol and bigint. typeof tells you which one you have, with one historical quirk it cannot tell null from object.',
        code: 'typeof "hi"      // "string"\ntypeof 42        // "number"\ntypeof true      // "boolean"\ntypeof undefined // "undefined"\ntypeof null      // "object"  <- a known bug\ntypeof Symbol()  // "symbol"\ntypeof 1n       // "bigint"'
      },
      {
        title: 'The operators and their precedence',
        body: 'Arithmetic first, then comparison, then logical, then assignment. The one to watch is that === compares type as well as value, while == coerces first.',
        code: '1 + "2"     // "12"  (string wins)\n"3" * "4"   // 12    (number wins)\n1 == "1"     // true  (coerced)\n1 === "1"    // false (types differ)'
      },
      {
        title: 'Strings are immutable',
        body: 'Every string method returns a new string. You cannot change a character in place, so you assign the result back.',
        code: 'let s = "hello";\ns = s.toUpperCase();   // "HELLO"\n\nconst name = "  imon  ";\nname.trim();           // "imon"\nname.slice(0, 4);      // "imon"'
      },
      {
        title: 'Template literals',
        body: 'Backticks interpolate, and they can span lines. This is the readable way to build a string out of values.',
        code: 'const n = "Imon";\nconst greeting = `Hello ${n}, you are ${21 * 2} years old`;\n\nconst multi = `line one\nline two`;'
      },
      {
        title: 'Arrays are lists',
        body: 'An array is indexed from zero. The methods that matter most are the ones that return a new array rather than changing the old one.',
        code: 'const xs = [3, 1, 2];\nxs.push(4);          // add to the end\nxs.map(x => x * 2);  // [6, 2, 4, 8]  (new array)\nxs.filter(x => x > 1);\nxs.reduce((a, b) => a + b, 0);\nxs.includes(2);      // true'
      },
      {
        title: 'Objects are keyed pairs',
        body: 'An object stores values under string or symbol keys. The dot and bracket notations both read a key; the bracket form also takes a variable.',
        code: 'const u = { name: "Imon", age: 21 };\nu.name;             // "Imon"\nconst k = "age";\nu[k];                 // 21\n\nconst { name } = u;   // destructure'
      },
      {
        title: 'Functions',
        body: 'A function takes parameters and returns a value. Arrow functions are a shorter syntax and do not have their own this, which is why they are the default in callbacks.',
        code: 'function add(a, b) {\n  return a + b;\n}\n\nconst add = (a, b) => a + b;\n\nconst noReturn = () => {\n  console.log("side effect");\n};'
      },
      {
        title: 'Scope',
        body: 'A variable is visible inside the function where it was declared and in every function inside that one. It is not visible the other way round.',
        code: 'function outer() {\n  const secret = 1;\n  function inner() {\n    return secret;   // works\n  }\n  return inner();\n}\n\n// console.log(secret);  // ReferenceError'
      },
      {
        title: 'Hoisting',
        body: 'Function declarations are hoisted to the top of their scope, so you can call one before its definition. Variables declared with let and const are not — touching them early is an error.',
        code: 'greet();\nfunction greet() { console.log("hi"); }   // works\n\nconsole.log(x);\nlet x = 1;    // ReferenceError'
      },
      {
        title: 'Conditions',
        body: 'if, else, the ternary operator and the logical operators all choose between paths. The ternary is an expression, so it produces a value.',
        code: 'const label = age >= 18 ? "adult" : "minor";\n\nif (a && b) { }\nif (a || b) { }\nif (!a) { }'
      },
      {
        title: 'Loops',
        body: 'for counts, for...of walks the values of an iterable, for...in walks the keys of an object. A while loop runs until its condition turns false.',
        code: 'for (let i = 0; i < 3; i++) { }\n\nfor (const x of xs) { }     // values\nfor (const k in obj) { }    // keys\n\nlet i = 0;\nwhile (i < 3) { i++; }'
      },
      {
        title: 'The built-in objects',
        body: 'Math, Date, JSON and String are the ones you reach for most. JSON.parse turns text into objects and JSON.stringify turns them back.',
        code: 'Math.max(1, 5, 3);      // 5\nMath.round(2.5);          // 3\nnew Date().getFullYear();\n\nJSON.stringify({ a: 1 });  // \'{"a":1}\'\nJSON.parse(\'{"a":1}\').a;  // 1'
      },
      {
        title: 'Errors',
        body: 'A thrown error stops the function unless something catches it. try catches, finally always runs, and the throw statement raises one yourself.',
        code: 'try {\n  JSON.parse(bad);\n} catch (err) {\n  console.error(err.message);\n} finally {\n  console.log("always");\n}\n\nthrow new Error("stop");'
      },
      {
        title: 'The this keyword',
        body: 'this is the object the function was called on. An arrow function has no this of its own, so it takes the one from the scope around it.',
        code: 'const user = {\n  name: "Imon",\n  greet() { return this.name; },\n  greet2: () => "no this here"\n};'
      },
      {
        title: 'Modules',
        body: 'export sends something out of a file, import brings it in. The name after export can be renamed on the way in.',
        code: '// math.js\nexport const add = (a, b) => a + b;\nexport default function mul(a, b) { return a * b; }\n\n// app.js\nnimport { add } from "./math.js";\nimport mul from "./math.js";'
      },
      {
        title: 'The DOM',
        body: 'The page is a tree of objects. querySelector finds one node, querySelectorAll finds a list, and textContent reads or writes the text inside a node.',
        code: 'const h1 = document.querySelector("h1");\nh1.textContent = "New";\n\ndocument.querySelectorAll("li").forEach(li => {\n  console.log(li.textContent);\n});'
      },
      {
        title: 'Events',
        body: 'An event is something happening to an element. The handler receives the event, and you can stop it from travelling further.',
        code: 'form.addEventListener("submit", (event) => {\n  event.preventDefault();\n  send();\n});\n\nbutton.addEventListener("click", fn, { once: true });'
      },
      {
        title: 'Numbers and rounding',
        body: 'JavaScript has one number type. Floating point arithmetic gives odd answers, so rounding is something you do deliberately.',
        code: '0.1 + 0.2          // 0.30000000000000004\n(0.1 + 0.2).toFixed(2) // "0.30"\nMath.round(4.5)      // 5\nparseInt("42px")    // 42\nNumber("42")        // 42'
      },
      {
        title: 'Truthiness and falsy values',
        body: 'Eight values are falsy: false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy, including empty arrays and objects.',
        code: 'if ("") { }          // not taken\nif ([]) { }           // taken\nif (0) { }            // not taken\nif (NaN) { }          // not taken\nif ({}) { }           // taken'
      },
      {
        title: 'Spread and destructuring',
        body: 'The spread pulls the contents of an array or object into a new one. Destructuring takes a structure apart into named variables.',
        code: 'const more = [...xs, 4];\nconst copy = { ...obj, id: 1 };\n\nconst [first, ...rest] = xs;\nconst { a, b = 2 } = obj;'
      },
      {
        title: 'Equality and the loose rules',
        body: '=== and !== are the ones to use. == coerces the types first, and the coercion rules are surprising enough that it is worth treating == as a bug rather than a shortcut.',
        code: 'null == undefined   // true\nnull === undefined  // false\n"" == 0             // true\n"" === 0            // false\nNaN === NaN        // false'
      },
      {
        title: 'Optional chaining and nullish coalescing',
        body: 'Optional chaining stops a lookup from throwing when a value is missing. The nullish operator falls back only for null and undefined, not for other falsy values.',
        code: 'const city = user?.address?.city;\n\nconst name = input ?? "anonymous";  // "" stays ""\nconst name2 = input || "anonymous"; // "" becomes "anonymous"'
      }
    ],
    exam: 'You pick one of four answers. A wrong answer shows you the right one and the reason, and you can try again. You earn XP the first time you get a question right.',
    outcome: 'You know what the words mean, so the code in the rest of the course stops looking like a wall of symbols.'
  }
};

/**
 * The material for a chapter.
 *
 * The lookup is by exact chapter name, then by a case-insensitive match, so
 * a chapter that arrives with slightly different spacing still finds its
 * notes. When nothing matches, the general material is returned.
 */
export function chapterMaterial(chapterName) {
  if (!chapterName) return null;
  if (CHAPTERS[chapterName]) return CHAPTERS[chapterName];
  const wanted = String(chapterName).trim().toLowerCase();
  const key = Object.keys(CHAPTERS).find(name => name.trim().toLowerCase() === wanted);
  if (key) return CHAPTERS[key];
  // A track registers its own chapter bank, so the same lookup serves
  // every course on the site.
  for (const bank of EXTRA_CHAPTER_BANKS) {
    if (bank[chapterName]) return bank[chapterName];
    const name = Object.keys(bank).find(entry => entry.trim().toLowerCase() === wanted);
    if (name) return bank[name];
  }
  return null;
}

/**
 * The chapter banks registered by the other tracks.
 *
 * A track adds its own with `registerChapters`, so `chapterMaterial` and
 * `courseFor` find the material without every track having to be known
 * here.
 */
const EXTRA_CHAPTER_BANKS = [];

/**
 * Register a chapter bank and its course card.
 *
 * The bank is a map of chapter name to the material, the same shape the
 * Code Lab uses, and the card is the course summary shown above the
 * material.
 */
export function registerChapters(bank, card = null) {
  if (bank && typeof bank === 'object') EXTRA_CHAPTER_BANKS.push(bank);
  if (card) EXTRA_COURSE_CARDS.push(card);
  return { bank, card };
}

const EXTRA_COURSE_CARDS = [];

/**
 * The material for the course a chapter belongs to.
 *
 * A chapter in the HTML course gets the HTML course card, a chapter in
 * the CSS course gets the CSS course card, and a chapter from the
 * JavaScript course gets the JavaScript course card. The JavaScript
 * course is matched by the chapter bank rather than by the name, so the
 * chapters that came with the original HTML and CSS course keep the
 * card they always had.
 */
export function courseFor(chapterName) {
  const name = String(chapterName || '').toLowerCase();
  // A track's own card wins, because the track knows its chapters best.
  for (const card of EXTRA_COURSE_CARDS) {
    if (!card) continue;
    const chapters = Array.isArray(card.chapters) ? card.chapters : [];
    if (chapters.some(chapter => chapter.trim().toLowerCase() === name)) return card;
  }
  if (Object.keys(ADDED_CHAPTERS).some(chapter => chapter.toLowerCase() === name) && name.includes('javascript')) {
    return JS_COURSE;
  }
  if (name.includes('css')) return CSS_COURSE;
  if (name.includes('javascript') || name.includes('js')) return HTML_COURSE;
  if (name.includes('html')) return HTML_COURSE;
  return null;
}

/**
 * Fill the learning panel for a chapter.
 *
 * The panel shows the goal, the study material, the exam instructions and
 * the outcome. Every DOM access happens here, so the helpers above stay
 * pure.
 */
export function initLabLearn(root = document) {
  const panel = root.querySelector?.('[data-lab-learn]');
  if (!panel) return null;

  function render(chapterName) {
    const material = chapterMaterial(chapterName);
    const course = courseFor(chapterName);
    panel.textContent = '';
    if (!material) return 0;

    const sections = [];

    if (course) {
      sections.push({
        kind: 'course',
        title: 'The course',
        body: `${course.name} · ${course.level} · ${course.hours}. ${course.needs}`,
        topics: course.topics,
        outcome: course.outcome
      });
    }

    // A course can carry a notice that sits above everything else: a
    // warning about a change that matters to every lesson, such as a new
    // exam blueprint taking effect on a set date.
    if (course?.notice) {
      sections.push({
        kind: 'notice',
        title: course.noticeTitle || 'Before you start',
        body: course.notice
      });
    }

    // A chapter can carry its own notice, for the things that are true
    // of that chapter only. The AWS chapter uses it to say that the
    // labs are for learning and do not touch a real account.
    if (material.notice) {
      sections.push({
        kind: 'notice',
        title: material.noticeTitle || 'Before you start',
        body: material.notice
      });
    }

    // A course can name the tools the learner will be using. The block
    // is separate from the topics because a tool carries a download
    // link and a short tutorial, which the topic list has no room for.
    if (course?.tools?.length) {
      sections.push({
        kind: 'tools',
        title: 'Tools you will use',
        body: '',
        tools: course.tools
      });
    }

    // A chapter can name its own tools as well. The AWS chapter uses
    // this for the simulator and for the two local emulators, because
    // those belong to that chapter and not to the whole course.
    if (material.tools?.length) {
      sections.push({
        kind: 'tools',
        title: material.toolsTitle || 'Tools for this chapter',
        body: '',
        tools: material.tools
      });
    }

    // A course can show the terminal it is taught in. The Linux course
    // is taught in Ghostty, and its logo is drawn in ASCII the way
    // Ghostty draws it.
    if (course?.terminal) {
      sections.push({
        kind: 'terminal',
        title: course.terminal.title || 'The terminal',
        body: course.terminal.body || '',
        terminal: course.terminal
      });
    }

    sections.push({ kind: 'goal', title: 'The goal', body: material.goal });
    sections.push({ kind: 'material', title: 'Study material', body: '', material: material.material });
    sections.push({ kind: 'exam', title: 'How this is checked', body: material.exam });
    sections.push({ kind: 'outcome', title: 'What you can do after', body: material.outcome });

    for (const section of sections) {
      const block = document.createElement('section');
      block.className = `lab-learn-block lab-learn-${section.kind}`;

      const heading = document.createElement('h3');
      heading.className = 'lab-learn-block-title';
      heading.textContent = section.title;
      block.append(heading);

      if (section.body) {
        const body = document.createElement('p');
        body.className = section.kind === 'notice'
          ? 'lab-learn-block-body lab-learn-block-notice'
          : 'lab-learn-block-body';
        body.textContent = section.body;
        block.append(body);
      }

      if (section.topics) {
        const list = document.createElement('ul');
        list.className = 'lab-learn-topics';
        for (const topic of section.topics) {
          const item = document.createElement('li');
          item.textContent = topic;
          list.append(item);
        }
        block.append(list);
      }

      if (section.outcome) {
        const outcome = document.createElement('p');
        outcome.className = 'lab-learn-block-outcome';
        outcome.textContent = section.outcome;
        block.append(outcome);
      }

      // Each tool gets its own card: the name, what it is for, a link
      // to the download and the first steps, so a learner who has never
      // opened the program can get going without leaving the page.
      if (section.tools) {
        const list = document.createElement('div');
        list.className = 'lab-learn-tools';
        for (const tool of section.tools) {
          const card = document.createElement('article');
          card.className = 'lab-learn-tool';

          const heading = document.createElement('h4');
          heading.className = 'lab-learn-tool-title';
          heading.textContent = tool.name || '';
          card.append(heading);

          if (tool.purpose) {
            const purpose = document.createElement('p');
            purpose.className = 'lab-learn-tool-purpose';
            purpose.textContent = tool.purpose;
            card.append(purpose);
          }

          if (tool.download) {
            const link = document.createElement('a');
            link.className = 'lab-learn-tool-link';
            link.href = tool.download;
            link.textContent = tool.linkText || 'Download and install';
            link.rel = 'noopener';
            card.append(link);
          }

          if (tool.tutorial?.length) {
            const steps = document.createElement('ol');
            steps.className = 'lab-learn-tool-steps';
            for (const step of tool.tutorial) {
              const item = document.createElement('li');
              item.textContent = step;
              steps.append(item);
            }
            card.append(steps);
          }

          if (tool.code) {
            const pre = document.createElement('pre');
            pre.className = 'lab-learn-code';
            const code = document.createElement('code');
            code.textContent = tool.code;
            pre.append(code);
            card.append(pre);
          }

          list.append(card);
        }
        block.append(list);
      }

      if (section.terminal) {
        const wrap = document.createElement('div');
        wrap.className = 'lab-learn-terminal';

        const art = document.createElement('pre');
        art.className = 'lab-learn-terminal-art';
        art.setAttribute('aria-label', section.terminal.alt || 'The Ghostty logo, drawn in ASCII');
        art.setAttribute('role', 'img');
        wrap.append(art);

        const caption = document.createElement('p');
        caption.className = 'lab-learn-terminal-caption';
        caption.textContent = section.terminal.caption || '';
        if (section.terminal.link) {
          const link = document.createElement('a');
          link.className = 'lab-learn-terminal-link';
          link.href = section.terminal.link;
          link.textContent = section.terminal.linkText || 'Read more';
          link.rel = 'noopener';
          caption.append(' ', link);
        }
        wrap.append(caption);
        block.append(wrap);

        // The animation is only drawn once the panel is on screen, so
        // the frames are not paid for on a page nobody opens.
        if (section.terminal.animation === 'ghostty') {
          import('./ghostty-logo.js')
            .then(({ playGhosttyLogo }) => playGhosttyLogo(art))
            .catch(() => {});
        }
      }

      if (section.material) {
        const list = document.createElement('div');
        list.className = 'lab-learn-material';
        for (const entry of section.material) {
          const card = document.createElement('article');
          card.className = 'lab-learn-card';
          const title = document.createElement('h4');
          title.className = 'lab-learn-card-title';
          title.textContent = entry.title;
          const body = document.createElement('p');
          body.className = 'lab-learn-card-body';
          body.textContent = entry.body;
          card.append(title, body);
          if (entry.code) {
            const pre = document.createElement('pre');
            pre.className = 'lab-learn-code';
            const code = document.createElement('code');
            code.textContent = entry.code;
            pre.append(code);
            card.append(pre);
          }
          // A block can carry a chart, so the numbers in the lesson are
          // drawn as well as written.
          if (entry.chart) {
            const figure = renderChart(entry.chart);
            if (figure) card.append(figure);
          }
          // A block can carry a video, so the thing the lesson is about
          // can be watched as well as read. The player is only made when
          // the reader presses the poster.
          if (entry.video) {
            const figure = renderVideo(entry.video);
            if (figure) card.append(figure);
          }
          list.append(card);
        }
        block.append(list);
      }

      panel.append(block);
    }

    return sections.length;
  }

  return { render };
}
