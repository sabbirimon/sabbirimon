/**
 * The study material for the chapters added with the w3schools topic
 * course.
 *
 * These chapters cover the parts of the web platform that the Codédex
 * courses do not reach: the whole of JavaScript as a language, CSS Grid,
 * and the HTML that carries tables, lists and media.
 *
 * Each chapter carries the same four things as the chapter in
 * `lab-chapters.js`: a goal, the study material, the exam instructions and
 * the outcome.
 *
 * House rules: the data is pure, so the whole file can be imported under
 * node and tested without a DOM.
 */

/** The JavaScript course as advertised on the w3schools JavaScript page. */
export const JS_COURSE = {
  name: 'The Origins III: JavaScript',
  level: 'Beginner',
  hours: 'About 30 hours',
  free: true,
  topics: ['Syntax and comments', 'Variables and types', 'Operators', 'Strings', 'Arrays', 'Objects', 'Functions', 'Conditions and loops', 'The DOM', 'Events', 'Timers and storage', 'Error handling'],
  outcome: 'Make a page respond to what a person does, and keep that state between visits.',
  needs: 'No prior coding experience needed.'
};

/** The chapter learning material for the added chapters. */
export const ADDED_CHAPTERS = {
  'JavaScript · Variables & types': {
    goal: 'Learn how to name a value, how to pick the keyword that declares it, and how to ask what type it is.',
    material: [
      {
        title: 'A variable is a name for a value',
        body: 'You write the name, an equals sign, and the value. The value can change later unless the name is a constant.',
        code: 'let count = 0;\nlet name = "Imon";'
      },
      {
        title: 'Three ways to declare a name',
        body: 'const is for a value that never changes, let is for one that does, and var is the old way. Prefer const and let.',
        code: 'const taxRate = 0.15;\nlet score = 0;\nvar legacy = "avoid me";',
        chart: {
          kind: 'bar',
          title: 'The kinds of scope',
          caption: 'A var is function-scoped and a let or const is block-scoped, which is why a loop variable behaves differently.',
          data: [
            { label: 'Global', value: 1, color: '#65b2ff' },
            { label: 'Function', value: 1, color: '#95ffa4' },
            { label: 'Block', value: 1, color: '#ffb86c' },
            { label: 'Module', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The types you will meet',
        body: 'A string is text in quotes, a number is written bare, a boolean is true or false, and null means "deliberately nothing".',
        code: 'typeof "hello";  // "string"\ntypeof 42;      // "number"\ntypeof true;    // "boolean"\ntypeof null;    // "object" — a famous quirk'
      },
      {
        title: 'undefined is the absence of a value',
        body: 'A name that was declared but never given a value holds undefined. It is not the same as null, which you choose on purpose.',
        code: 'let a;      // undefined\nlet b = null; // deliberately empty'
      }
    ],
    exam: 'The checker reads your script as text and looks for the keywords the exercise names — let, const, typeof — ignoring anything inside a comment.',
    outcome: 'You can hold a value, choose the right keyword for it, and ask what type it is.'
  },

  'JavaScript · Operators': {
    goal: 'Learn the symbols that do the work: arithmetic, comparison, logical and assignment.',
    material: [
      {
        title: 'Arithmetic operators',
        body: 'Addition, subtraction, multiplication, division, and the remainder that gives you the leftover after dividing.',
        code: '17 % 5;  // 2 — the remainder\n2 ** 8;   // 256 — the power'
      },
      {
        title: 'Two kinds of equality',
        body: '=== compares the value and the type. == compares the value and quietly converts the type, which is a common source of bugs.',
        code: '5 === "5";  // false — different types\n5 == "5";   // true  — the string is converted'
      },
      {
        title: 'The comparison operators',
        body: 'They return true or false, so they fit straight into an if.',
        code: 'age >= 18;\nage !== 20;\nname == "Imon";'
      },
      {
        title: 'Logical operators combine conditions',
        body: '&& needs both to be true, || needs only one, and ! flips a value.',
        code: 'age > 18 && hasTicket;  // both\nage > 18 || hasTicket;  // either\n!isLoading;              // the opposite'
      },
      {
        title: 'Assignment operators',
        body: 'A single equals assigns. The double ones do the arithmetic and assign in one step.',
        code: 'score += 10;\nscore *= 2;\ncount++;'
      }
    ],
    exam: 'The checker looks for the operators the exercise names in your script, and skips anything that appears inside a comment.',
    outcome: 'You can do arithmetic and turn several conditions into one answer.'
  },

  'JavaScript · Strings': {
    goal: 'Learn to build text, read it, and change it without damaging the original.',
    material: [
      {
        title: 'Strings are text in quotes',
        body: 'Single quotes, double quotes and backticks all make a string. Backticks have one extra job.',
        code: 'let a = "double";\nlet b = \'single\';\nlet c = `backtick`;'
      },
      {
        title: 'Joining text with +',
        body: 'The plus sign joins two strings. Mind the gap — it does not add one for you.',
        code: 'let full = first + " " + last;'
      },
      {
        title: 'A template literal drops a value straight in',
        body: 'Inside backticks, ${name} is replaced with the value. It is cleaner than joining with plus signs.',
        code: 'let line = `Hello ${name}, you are ${age} years old`;'
      },
      {
        title: 'String methods give back a new string',
        body: 'toUpperCase, trim, slice and replace leave the original alone, so you keep the value you started with.',
        code: 'let shout = text.toUpperCase();\nlet clean = "  hi  ".trim();'
      },
      {
        title: 'The length of a string',
        body: 'length is a property, not a method, so it takes no parentheses.',
        code: '"hello".length;  // 5'
      }
    ],
    exam: 'The checker looks for the string features the exercise names, and for a template literal it looks for the ${ } part.',
    outcome: 'You can build a piece of text out of other pieces and change its shape safely.'
  },

  'JavaScript · Arrays': {
    goal: 'Learn to hold a list, walk through it, and change it.',
    material: [
      {
        title: 'An array is a list in square brackets',
        body: 'The items are separated by commas and each one has a position, counted from zero.',
        code: 'let fruits = ["apple", "pear", "plum"];\nfruits[0];  // "apple"'
      },
      {
        title: 'Length tells you how many there are',
        body: 'It is a property, so it takes no parentheses.',
        code: 'fruits.length;  // 3'
      },
      {
        title: 'Adding and removing',
        body: 'push adds to the end, pop takes off the end, unshift adds to the front and shift takes off the front.',
        code: 'fruits.push("plum");\nfruits.pop();'
      },
      {
        title: 'map, filter and forEach',
        body: 'map builds a new list from the old one, filter keeps only the items a test approves of, and forEach runs a function once per item.',
        code: 'const doubled = scores.map(n => n * 2);\nconst best = scores.filter(n => n > 50);\nscores.forEach(n => console.log(n));'
      },
      {
        title: 'The loop that walks a list',
        body: 'for...of gives you each item in turn, which is easier to read than counting through the indexes.',
        code: 'for (const fruit of fruits) {\n  console.log(fruit);\n}'
      }
    ],
    exam: 'The checker looks for the array features the exercise names, such as push, map or length.',
    outcome: 'You can keep a list, walk it, and turn it into a new list.'
  },

  'JavaScript · Objects': {
    goal: 'Learn to hold related values together under names, and read them back.',
    material: [
      {
        title: 'An object is a set of key–value pairs',
        body: 'The keys go in curly braces with a colon between each key and its value.',
        code: 'let book = {\n  title: "The Origins",\n  author: "Codédex",\n  pages: 240\n};'
      },
      {
        title: 'Read a property with a dot',
        body: 'The dot goes between the object and the key. Brackets work too, and are needed when the key is not a plain word.',
        code: 'book.title;\nbook["pages"];'
      },
      {
        title: 'Write a property',
        body: 'Assigning to a property that does not exist creates it.',
        code: 'book.year = 2019;'
      },
      {
        title: 'A method is a function on an object',
        body: 'A function stored as a property is called with the object as its first argument.',
        code: 'let counter = {\n  count: 0,\n  add() {\n    this.count += 1;\n  }\n};'
      }
    ],
    exam: 'The checker looks for the property names and the object syntax the exercise names.',
    outcome: 'You can group related values and reach any one of them by name.'
  },

  'JavaScript · Functions': {
    goal: 'Learn to name a piece of work once and call it as many times as you need.',
    material: [
      {
        title: 'A function is a named block of code',
        body: 'The name goes after the keyword, the parameters go in the brackets, and the body goes in the braces.',
        code: 'function greet(name) {\n  return `Hello ${name}`;\n}'
      },
      {
        title: 'Parameters go in, a return comes out',
        body: 'A function without a return gives back undefined. Return ends the function right there.',
        code: 'function add(a, b) {\n  return a + b;\n}\nadd(2, 3);  // 5'
      },
      {
        title: 'An arrow function is shorter',
        body: 'It writes the parameters, then the arrow, then the body. When there is one parameter and one returned expression, both braces and the return keyword can go.',
        code: 'const double = n => n * 2;\nconst add = (a, b) => a + b;'
      },
      {
        title: 'A function is a value',
        body: 'It can be passed to another function or returned from one, which is how callbacks work.',
        code: 'const run = fn => fn(2);\nrun(double);  // 4'
      }
    ],
    exam: 'The checker looks for the function keyword, the arrow, or the exact call the exercise names — for example that add is called with 2 and 3.',
    outcome: 'You can write a piece of work once and reuse it wherever it is needed.'
  },

  'JavaScript · Conditions & loops': {
    goal: 'Learn to make a decision and to repeat a piece of work.',
    material: [
      {
        title: 'if runs a block only when a condition is true',
        body: 'The condition goes in brackets, the block in braces.',
        code: 'if (score >= 50) {\n  console.log("Pass");\n}'
      },
      {
        title: 'else covers the other case',
        body: 'else if covers a second condition. Only the first matching branch runs.',
        code: 'if (score >= 50) {\n  console.log("Pass");\n} else if (score >= 30) {\n  console.log("Almost");\n} else {\n  console.log("Fail");\n}'
      },
      {
        title: 'A for loop counts',
        body: 'It starts, it tests, and it changes — and it runs the body once per pass.',
        code: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}'
      },
      {
        title: 'A while loop keeps going while it is true',
        body: 'It is the better choice when you do not know the count in advance. Make sure something inside changes the condition, or it never ends.',
        code: 'let count = 5;\nwhile (count > 0) {\n  console.log(count);\n  count -= 1;\n}'
      },
      {
        title: 'break and continue',
        body: 'break leaves the loop entirely. continue skips the rest of this pass and starts the next one.',
        code: 'for (const n of numbers) {\n  if (n < 0) continue;\n  if (n > 100) break;\n}'
      }
    ],
    exam: 'The checker looks for the control-flow keywords the exercise names: if, else, for, while.',
    outcome: 'You can make a decision and repeat a piece of work the right number of times.'
  },

  'JavaScript · The DOM': {
    goal: 'Learn to reach into the page, read what is there, and change it.',
    material: [
      {
        title: 'The DOM is the page as a tree of objects',
        body: 'Every element is an object with properties and methods, and the browser keeps it in step with what is on screen.',
        code: 'const heading = document.getElementById("title");\nheading.textContent;  // "IMON World"'
      },
      {
        title: 'Three ways to find an element',
        body: 'getElementById finds one element by its id, querySelector finds the first match for any CSS selector, and getElementsByClassName finds every match.',
        code: 'document.getElementById("title");\ndocument.querySelector(".card");\ndocument.getElementsByClassName("card");'
      },
      {
        title: 'Change the text, never the markup',
        body: 'textContent writes plain text. innerHTML writes markup and runs any script inside it, so use it only with content you trust.',
        code: 'heading.textContent = "New title";'
      },
      {
        title: 'Build an element and put it on the page',
        body: 'createElement makes a detached element. It only appears once it is appended to something already in the page.',
        code: 'const li = document.createElement("li");\nli.textContent = "New";\nlist.appendChild(li);'
      },
      {
        title: 'Change an attribute',
        body: 'setAttribute writes any attribute, and classList adds or removes a class without rewriting the attribute.',
        code: 'button.setAttribute("aria-expanded", "true");\nbutton.classList.add("is-open");'
      }
    ],
    exam: 'The checker looks for the DOM methods the exercise names — getElementById, querySelector, createElement, appendChild or textContent.',
    outcome: 'You can read the page as data and write back to it.'
  },

  'JavaScript · Events': {
    goal: 'Learn to run your code when the reader does something.',
    material: [
      {
        title: 'A listener waits for something to happen',
        body: 'addEventListener takes the name of the event and the function to run when it fires.',
        code: 'button.addEventListener("click", () => {\n  console.log("clicked");\n});'
      },
      {
        title: 'The event object tells you what happened',
        body: 'It is the first argument of the handler. event.target is the element the event happened on, and event.key is the key that was pressed.',
        code: 'input.addEventListener("keydown", event => {\n  console.log(event.key);\n});'
      },
      {
        title: 'Stop the browser doing its usual thing',
        body: 'preventDefault stops a link from following its href and a form from submitting.',
        code: 'form.addEventListener("submit", event => {\n  event.preventDefault();\n});'
      },
      {
        title: 'Stop it going any further',
        body: 'stopPropagation keeps the event from reaching any parent that is also listening for it.',
        code: 'row.addEventListener("click", event => {\n  event.stopPropagation();\n});'
      },
      {
        title: 'Common events',
        body: 'click, change, input, submit, keydown, mouseover and scroll cover most of what a page reacts to.',
        code: 'input.addEventListener("input", handleInput);'
      }
    ],
    exam: 'The checker looks for addEventListener and the event name the exercise names, such as click or submit.',
    outcome: 'Your code runs when the reader acts, and you know which element the action happened on.'
  },

  'JavaScript · Timers & storage': {
    goal: 'Learn to run code later, and to remember something between visits.',
    material: [
      {
        title: 'setTimeout runs once, later',
        body: 'The delay is in milliseconds, so half a second is 500.',
        code: 'setTimeout(() => {\n  console.log("Ready");\n}, 500);',
        chart: {
          kind: 'bar',
          title: 'The timers you will use',
          caption: 'A timeout runs once after a delay and an interval keeps running until you clear it.',
          data: [
            { label: 'setTimeout', value: 1, color: '#65b2ff' },
            { label: 'setInterval', value: 1, color: '#95ffa4' },
            { label: 'clearTimeout', value: 1, color: '#ffb86c' },
            { label: 'clearInterval', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'setInterval runs again and again',
        body: 'It keeps going until you stop it with clearInterval.',
        code: 'const id = setInterval(() => {\n  counter += 1;\n}, 1000);\nclearInterval(id);'
      },
      {
        title: 'localStorage keeps a value between visits',
        body: 'It holds strings only, and it belongs to the origin the page came from.',
        code: 'localStorage.setItem("score", "42");\nlocalStorage.getItem("score");'
      },
      {
        title: 'Remove it when it is no longer wanted',
        body: 'removeItem deletes one key and clear empties the whole store.',
        code: 'localStorage.removeItem("score");\nlocalStorage.clear();'
      },
      {
        title: 'Read it back safely',
        body: 'A key that was never set gives back null, so check before you use the value.',
        code: 'const saved = localStorage.getItem("score");\nif (saved === null) {\n  console.log("nothing saved yet");\n}'
      }
    ],
    exam: 'The checker looks for the timer and storage calls the exercise names: setTimeout, setInterval, localStorage, setItem or getItem.',
    outcome: 'You can put work off until later and keep a score between visits.'
  },

  'JavaScript · Error handling': {
    goal: 'Learn what to do when something goes wrong, so the page survives it.',
    material: [
      {
        title: 'A try block can fail',
        body: 'The catch block receives the error and decides what to do about it.',
        code: 'try {\n  JSON.parse(text);\n} catch (error) {\n  console.log("That was not valid JSON");\n}'
      },
      {
        title: 'Throw an error of your own',
        body: 'throw raises an error on purpose, to stop a function that has been given something it cannot work with.',
        code: 'function withdraw(amount) {\n  if (amount < 0) {\n    throw new Error("The amount cannot be negative");\n  }\n}'
      },
      {
        title: 'finally always runs',
        body: 'It is the right place for the clean-up that has to happen whether it worked or not.',
        code: 'try {\n  load();\n} catch (error) {\n  report(error);\n} finally {\n  hideSpinner();\n}'
      },
      {
        title: 'Checking a type before you rely on it',
        body: 'typeof tells you what a value is, so you can stop before a mistake turns into a crash.',
        code: 'if (typeof item === "undefined") {\n  return;\n}'
      }
    ],
    exam: 'The checker looks for the keywords the exercise names: try, catch, throw or finally.',
    outcome: 'A failure shows a message instead of a broken page.'
  },

  'HTML · Tables & media': {
    goal: 'Learn the elements that carry data, pictures, sound and video.',
    material: [
      {
        title: 'A table is rows and cells',
        body: 'A row is a tr, a cell is a td, and a heading cell is a th. The table itself is a table.',
        code: '<table>\n  <tr><th>Name</th><th>Score</th></tr>\n  <tr><td>Ada</td><td>10</td></tr>\n</table>'
      },
      {
        title: 'thead, tbody and tfoot split the table up',
        body: 'They tell a reader which part of the table they are looking at, and let a long table scroll on its own.',
        code: '<table>\n  <thead><tr><th>Name</th></tr></thead>\n  <tbody><tr><td>Ada</td></tr></tbody>\n</table>'
      },
      {
        title: 'A cell can span several columns or rows',
        body: 'colspan and rowspan let one cell cover a wider area of the table.',
        code: '<td colspan="2">Covers two columns</td>\n<td rowspan="2">Covers two rows</td>'
      },
      {
        title: 'An image needs a source and an alt',
        body: 'The alt text describes the image for a reader who cannot see it, and it is shown when the image does not load.',
        code: '<img src="cat.png" alt="A cat asleep on a keyboard">'
      },
      {
        title: 'Sound and video have the same shape',
        body: 'Both need controls so the reader can start and pause them, and both can have a fallback message inside.',
        code: '<video src="clip.mp4" controls></video>\n<audio src="sound.mp3" controls></audio>'
      }
    ],
    exam: 'The checker looks for the elements and attributes the exercise names, such as table, thead, th, td, colspan, img, video or audio.',
    outcome: 'You can present data in a table and put pictures, sound and video on a page.'
  },

  'CSS · Grid': {
    goal: 'Learn to lay a page out in rows and columns, and to rearrange it for a small screen.',
    material: [
      {
        title: 'A grid container lays out its children',
        body: 'Setting display to grid turns the element into a container and its direct children into items.',
        code: '.grid {\n  display: grid;\n}'
      },
      {
        title: 'grid-template-columns sets the columns',
        body: 'A value in fr shares the leftover space between the columns. repeat() saves you writing the same value over and over.',
        code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}',
        chart: {
          kind: 'bar',
          title: 'The grid properties',
          caption: 'The template defines the tracks and the placement properties put the items into them.',
          data: [
            { label: 'grid-template-columns', value: 1, color: '#65b2ff' },
            { label: 'grid-template-rows', value: 1, color: '#95ffa4' },
            { label: 'grid-area', value: 1, color: '#ffb86c' },
            { label: 'gap', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'gap puts space between the tracks',
        body: 'It works the same way in both directions, and it never adds space outside the container.',
        code: '.grid {\n  display: grid;\n  gap: 16px;\n}'
      },
      {
        title: 'Place items by name',
        body: 'grid-template-areas draws a map of named regions, and grid-area puts an item into one of them.',
        code: '.grid {\n  display: grid;\n  grid-template-areas:\n    "header header"\n    "side   main";\n}\n.side { grid-area: side; }'
      },
      {
        title: 'Change the layout for a small screen',
        body: 'A media query applies a rule only when the screen is a certain width or narrower, so the phone gets a different layout.',
        code: '@media (max-width: 600px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}'
      }
    ],
    exam: 'The checker looks for the grid properties the exercise names — display: grid, grid-template-columns, gap, grid-area or @media.',
    outcome: 'You can lay a page out in a grid and rearrange it when the screen gets narrow.'
  }
};
