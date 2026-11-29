/**
 * The React Lab chapters.
 *
 * The React path in twelve chapters, from a single component through
 * state, forms, lists and the hooks, and on to the choices about where
 * state lives.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const REACT_COURSE = {
  name: 'The React Bench: Components',
  level: 'Intermediate',
  hours: 'About 45 hours',
  free: true,
  topics: [
    'Components as the unit of a UI',
    'JSX and what it compiles to',
    'Props and the one-way flow of data',
    'State, and why it is not a variable',
    'Events and the synthetic event object',
    'Forms, controlled inputs and validation',
    'Conditional rendering and lists',
    'The lifecycle and the effect hook',
    'useState, useEffect, useRef and useMemo',
    'Styling without fighting the cascade',
    'Lifting state and choosing where it lives',
    'Context, reducers and shared state'
  ],
  outcome: 'Build an interface out of small components, keep the state in the right place, and explain every render you cause.',
  needs: 'You need JavaScript and some HTML. React itself is free, and every example here runs in a single file.',
  tools: [
    {
      name: 'React',
      purpose: 'The library itself. The documentation on react.dev is written by the React team and it is the best explanation of the render model you will read.',
      download: 'https://react.dev/learn',
      linkText: 'Learn at react.dev',
      tutorial: [
        'Create a project with "npx create-vite@latest my-app -- --template react".',
        'Run "npm install" and then "npm run dev" to see the app on port 5173.',
        'Open src/App.jsx: that single file is the whole application, and every file in src is a component.',
        'Edit the text inside the <h1> and the browser updates it without a refresh.',
        'Open the React Developer Tools browser extension and watch the component tree as the state changes.'
      ],
      code: 'npm create vite@latest my-app -- --template react\ncd my-app && npm install\nnpm run dev      http://localhost:5173\n\n// src/App.jsx\nexport default function App() {\n  return <h1>Hello world</h1>;\n}'
    },
    {
      name: 'React Developer Tools',
      purpose: 'The browser extension that shows the component tree, the props of every component and the state that caused the last render. It is the fastest way to find out why a component rendered twice.',
      download: 'https://react.dev/learn/react-developer-tools',
      linkText: 'Set-up guide at react.dev',
      tutorial: [
        'Install the extension for your browser from the Chrome or Firefox add-on store.',
        'Open the DevTools panel and pick the React tab.',
        'Click a component in the tree to see its props and its state.',
        'Turn on "Highlight updates" and change a value to see which components re-render.',
        'Use the "Record why each component rendered" setting to read the reason React gives.'
      ],
      code: 'Components tab   the tree\nProps tab        what a component was given\nHighlight updates   which components re-rendered\n"Record why each component rendered"   the reason'
    },
    {
      name: 'Vite',
      purpose: 'The build tool the modern React templates use. It starts in milliseconds and rebuilds only what changed, which is what makes the edit and refresh loop bearable while you learn.',
      download: 'https://vite.dev/guide/',
      linkText: 'Guide at vite.dev',
      tutorial: [
        'Install it with "npm create vite@latest my-app -- --template react".',
        'Start the dev server with "npm run dev" and open the printed address.',
        'Edit a file and save: the change is in the browser immediately, without a refresh.',
        'Build for production with "npm run build" and check the size in the output.',
        'Preview the build with "npm run preview" to test the production bundle locally.'
      ],
      code: 'npm run dev        the dev server\nnpm run build      the production build into dist/\nnpm run preview    serve the production build\n\nvite.config.js\nexport default { server: { port: 5173 } };'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const REACT_CHAPTERS = {
  'React · Components': {
    goal: 'Break an interface into components and write one that returns JSX.',
    material: [
      {
        title: 'A component is a function that returns markup',
        body: 'A React component is an ordinary JavaScript function whose name starts with a capital letter and which returns something React can render. The capital matters: a lowercase name is treated as an HTML tag, so `<user />` would look for a `user` element in the document.',
        code: 'function Welcome() {\n  return <h1>Hello, world</h1>;\n}\n\nexport default function App() {\n  return (\n    <main>\n      <Welcome />\n    </main>\n  );\n}',
        video: {
          url: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
          title: 'React tutorial for beginners',
          author: 'Programming with Mosh',
          caption: 'The whole of React in one sitting: a function, markup returned from it, and the pieces composed together.'
        }
      },
      {
        title: 'The name decides how it is used',
        body: 'A capitalised tag is a variable in scope, so it is a component. A lowercase tag is a string, so it is an HTML element. There is no registration step and no class to extend: defining the function is the whole of it.',
        code: '<Welcome />   a component, from the variable Welcome\n<welcome />   an unknown HTML element\n\nconst Tag = "div";\n<Tag>       still a component, because Tag is capitalised'
      },
      {
        title: 'The file layout',
        body: 'A component per file is the convention, and the file is named after the component in PascalCase. The default export is what the import on the other side names, and a named export is useful when a file holds more than one thing.',
        code: '// src/components/ProfileCard.jsx\nexport default function ProfileCard({ name }) {\n  return <article className="card">{name}</article>;\n}\n\n// src/App.jsx\nimport ProfileCard from "./components/ProfileCard";'
      },
      {
        title: 'Props go in, markup comes out',
        body: 'A component receives its inputs as a single object called props. The function body reads the values it needs and returns the markup. A component that takes no props still declares the empty object so the shape stays obvious.',
        code: 'function Card({ title, body }) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{body}</p>\n    </article>\n  );\n}\n\n<Card title="SQL" body="Ask a database a question." />'
      },
      {
        title: 'Components compose',
        body: 'A page is a tree of components, and each one owns only its own part of the markup. Composition is preferred over configuration: a page that is built from a header, a list and a card is easier to change than one page component with fifteen boolean props.',
        code: '<Layout>\n  <Header title="Track" />\n  <List items={tracks} renderItem={(t) => <Card title={t.name} />} />\n  <Footer />\n</Layout>\n\nEach component owns its own markup and nothing else.'
      },
      {
        title: 'Fragment, when you need two siblings',
        body: 'A component returns one thing. When you need two, wrap them in a Fragment, which adds no element to the DOM. The short form `<>...</>` is the one you will see most; the long form `<React.Fragment>` takes a key, which matters when you map over a list.',
        code: 'function Cells({ a, b }) {\n  return (\n    <>\n      <td>{a}</td>\n      <td>{b}</td>\n    </>\n  );\n}\n\n// with a key:\n<React.Fragment key={row.id}>...</React.Fragment>'
      }
    ],
    exam: 'Write a component that takes two props and returns markup, say why a component name starts with a capital letter, and explain what a Fragment is for.',
    outcome: 'You can split an interface into components that each own one part of it.'
  },
  'React · JSX': {
    goal: 'Write JSX confidently, including the parts that are not HTML.',
    material: [
      {
        title: 'JSX is not a string',
        body: 'JSX looks like HTML but it is an expression that produces JavaScript objects, and the browser never sees it. It is transformed into a call that React renders. That is why a component can return it, store it in a variable and put it inside an array.',
        code: '// JSX\nconst el = <h1 className="title">Hello</h1>;\n\n// what it becomes\nconst el = React.createElement("h1", { className: "title" }, "Hello");'
      },
      {
        title: 'The differences from HTML',
        body: 'Three things change. `class` becomes `className` because `class` is a reserved word in JavaScript. `for` becomes `htmlFor` for the same reason. And every tag must close, including the ones HTML lets you leave open like `<br />` and `<img />`.',
        code: '<div className="card" htmlFor="email">\n  <img src="/logo.png" alt="IMON" />\n  <input type="email" />\n</div>'
      },
      {
        title: 'Expressions in curly braces',
        body: 'Curly braces put a JavaScript expression into the markup. It can be a variable, a call, an arithmetic expression or a conditional. A string in braces drops its quotes, because the quotes would be part of the value.',
        code: '<h1>Hello {user.name}</h1>\n<p>{items.length} items</p>\n<span>{score * 100}%</span>\n\n// quotes belong outside the braces:\n<p>{"plain text"}</p>'
      },
      {
        title: 'The style object and the className',
        body: 'The `style` prop takes an object, not a string, and the keys are the CSS property names in camelCase. Numeric values get a pixel unit automatically, so `fontSize: 16` means 16 pixels. For anything else, a class name is better, because CSS can do hover states and media queries that an inline style cannot.',
        code: '<div style={{ fontSize: 16, color: "#0f172a", marginTop: 8 }}>\n  Text\n</div>\n\n// hover states need a class\n<div className="card" />'
      },
      {
        title: 'Attributes and their two kinds',
        body: 'A string attribute is written with equals signs and quotes, like HTML. A JavaScript expression is written in curly braces. The difference matters for `className`, `style`, event handlers and anything that is not a plain string.',
        code: '<input type="text" value={name} disabled={isLocked} />\n\n// string:  type="text"\n// expression:  value={name}'
      },
      {
        title: 'Comments and conditionals',
        body: 'HTML comments do not work in JSX. A JavaScript comment inside braces does, and it needs braces around it. The same braces hold a conditional expression, which is the usual way to render one thing or another.',
        code: '{/* this is the only kind of comment JSX has */}\n\n{isOpen ? <Panel /> : <ClosedPanel />}\n{count > 0 && <Badge count={count} />}'
      }
    ],
    exam: 'Write JSX with a class, an expression, a style object and a conditional, and say which three HTML attributes have to be renamed.',
    outcome: 'You can write JSX without stopping to check whether an attribute is a string or an expression.'
  },
  'React · Props': {
    goal: 'Pass data into a component and control how it can be used.',
    material: [
      {
        title: 'Props are read-only',
        body: 'A component receives props and must not change them. A parent owns the data and decides what the child gets; the child renders what it was given. If a child needs to change something, it asks the parent, and the parent changes it.',
        code: 'function Counter({ value, onChange }) {\n  return <button onClick={() => onChange(value + 1)}>{value}</button>;\n}\n\n// the child never writes to props:\n// props.value = 5   is wrong'
      },
      {
        title: 'Destructuring in the parameter',
        body: 'The props object is usually destructured in the parameter list, which names each prop and gives it a default in the same breath. The defaults apply when the parent leaves the prop out, which is what makes a prop optional in practice.',
        code: 'function Card({ title, subtitle = "No subtitle", tags = [] }) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{subtitle}</p>\n      <ul>{tags.map(t => <li key={t}>{t}</li>)}</ul>\n    </article>\n  );\n}'
      },
      {
        title: 'Children and the children prop',
        body: 'The content between the tags of a component becomes the `children` prop. It can be a single node or several, and it is how a layout or a card wraps whatever it is given without knowing what that is.',
        code: 'function Panel({ title, children }) {\n  return (\n    <section>\n      <h2>{title}</h2>\n      {children}\n    </section>\n  );\n}\n\n<Panel title="Exercises">\n  <p>Anything goes in here.</p>\n</Panel>'
      },
      {
        title: 'Spreading and renaming',
        body: 'The spread operator copies every prop of an object into the element, which is how you pass a bag of props without naming them one by one. The `key` prop is special: React uses it to tell rows apart in a list, and it is not passed down to the component as a normal prop.',
        code: '<Card {...card} />   // title, subtitle and the rest\n\nfunction Row({ id, name }) {\n  // id is the key, so it is not in props\n  return <li>{name}</li>;\n}\n\n{rows.map(r => <Row key={r.id} id={r.id} name={r.name} />)}'
      },
      {
        title: 'Functions as props',
        body: 'A prop can be a function, and that is how a child asks the parent to do something. The child calls the function it was given rather than doing the work itself, so the parent keeps control of the data and the child stays simple.',
        code: 'function AddButton({ onAdd }) {\n  return <button onClick={onAdd}>Add</button>;\n}\n\n<AddButton onAdd={() => setItems([...items, newItem])} />'
      },
      {
        title: 'Children as a function',
        body: 'When a component needs to decide what its children look like, it takes a function instead of a node. The function receives whatever the parent wants to pass, so the parent decides the data and the component decides the shape.',
        code: 'function List({ items, children }) {\n  return <ul>{items.map(item => children(item))}</ul>;\n}\n\n<List items={tracks}>\n  {track => <li key={track.id}>{track.name}</li>}\n</List>'
      }
    ],
    exam: 'Write a component that takes a title, a tag list with a default and a callback, and explain what children is.',
    outcome: 'You can pass data and behaviour into a component while keeping the component itself in charge of only what it renders.'
  },
  'React · State': {
    goal: 'Hold data that changes, and understand exactly what a render is.',
    material: [
      {
        title: 'State is not a variable',
        body: 'A component re-renders when its state changes, but a plain variable is invisible to React: change it and nothing happens on the screen. State is a special value with a setter, and React knows to look at it after every event handler. That is the whole difference.',
        code: 'let count = 0;\ncount = count + 1;   // the screen does not change\n\nconst [count, setCount] = useState(0);\nsetCount(count + 1);   // React re-renders'
      },
      {
        title: 'The setter takes the next value, not a mutation',
        body: 'State is replaced, never edited. `setCount(count + 1)` works because you computed the next value. The functional form, `setCount(c => c + 1)`, is better when the next value depends on the current one, because it always receives the freshest value.',
        code: 'setCount(count + 1);        // uses the count from this render\nsetCount(c => c + 1);        // uses the latest count\n\n// two updates in one handler, both applied:\nsetCount(c => c + 1);\nsetCount(c => c + 1);        // count goes up by two'
      },
      {
        title: 'State is a snapshot',
        body: 'A state value does not change inside the handler that set it. The variable holds the value from the render the handler was created in, which is why reading it later in the same handler gives the old number. If you need the new value now, compute it yourself.',
        code: 'function handle() {\n  setCount(count + 1);\n  console.log(count);   // still the old number\n  console.log(count + 1);   // the new one, computed by hand\n}',
        video: {
          url: 'https://www.youtube.com/watch?v=WeBwQNPhEOE',
          title: 'React rendering and the lifecycle',
          author: 'iNeedTech',
          caption: 'Why the value of a state variable is fixed for the whole of one render, which is the thing that surprises people first.'
        }
      },
      {
        title: 'What counts as the same state',
        body: 'React compares the previous state with the next one using Object.is, which means an object is only the same if it is the same reference. So an object that should not change must be given a new identity, and an object that should not change must be given the same one back.',
        code: 'setUser({ ...user, name: "New" });   // new reference, re-renders\nsetUser(user);                  // same reference, no re-render\nsetCount(count);                 // same value, no re-render'
      },
      {
        title: 'Lifting state up',
        body: 'When two components need the same value, the state belongs in their closest common parent, and the parent passes it down as props. Lifting it up is almost always the right first move, because it makes the data flow in one direction and visible.',
        code: 'function Panel() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <Toggle open={open} onToggle={() => setOpen(!open)} />\n      <Body open={open} />\n    </>\n  );\n}'
      },
      {
        title: 'One state, or several',
        body: 'Two pieces of state that always change together should be one state object. Two that change independently should be two states. A common mistake is a single object where every update has to spread the old one, and a second is keeping two states that must never disagree.',
        code: '// independent: two states\nconst [open, setOpen] = useState(false);\nconst [count, setCount] = useState(0);\n\n// related: one object\nconst [form, setForm] = useState({ name: "", email: "" });\nsetForm(f => ({ ...f, name: "Sabbir" }));'
      }
    ],
    exam: 'Explain why a plain variable does not re-render, say what the functional setter form is for, and describe how state is compared.',
    outcome: 'You can hold changing data in a component and predict exactly which change causes a render.'
  },
  'React · Events': {
    goal: 'Handle clicks, input and keyboard events, and stop the browser doing what it would.',
    material: [
      {
        title: 'The handler is a prop',
        body: 'An event handler is a function passed as a prop like any other, and the name is the event with `on` in front. The handler goes on the element that should react, and it receives a synthetic event object with the details of what happened.',
        code: '<button onClick={handleClick}>Save</button>\n<form onSubmit={handleSubmit}>\n<input onChange={handleChange} value={name} />\n</form>\n\nfunction handleClick(event) {\n  console.log(event.type);   // "click"\n}'
      },
      {
        title: 'The synthetic event',
        body: 'React gives you its own event object, not the browser\'s, so the same code works in every browser. It has the useful methods of the native one: `preventDefault` stops the browser action, and `stopPropagation` stops the event travelling up the tree.',
        code: 'function handleSubmit(event) {\n  event.preventDefault();   // do not reload the page\n  save();\n}\n\nfunction handleClick(event) {\n  event.stopPropagation();  // do not reach the parent\n}'
      },
      {
        title: 'The handler identity matters',
        body: 'A function defined in the body of a component is a new function on every render, so passing it straight to a child prop means the child sees a changed prop every time. When the child is memoised, that defeats the memo. Use `useCallback` when the identity has to be stable.',
        code: '// new function every render\n<Row onSelect={() => select(row.id)} />\n\n// stable identity\nconst handleSelect = useCallback(() => select(row.id), [row.id]);\n<Row onSelect={handleSelect} />'
      },
      {
        title: 'Events bubble',
        body: 'An event on a child travels up through every ancestor, and the handler on the ancestor runs too. This is how a click on a row inside a table can be caught by the table. To stop it, call `stopPropagation` on the event.',
        code: '<tr onClick={() => selectAll()}>\n  <td onClick={(e) => { e.stopPropagation(); selectOne(id); }}>\n    {name}\n  </td>\n</tr>'
      },
      {
        title: 'Keyboard and form events',
        body: 'A submit event belongs to the form, not the button, which is why `onSubmit` is where the work goes. Pressing Enter in a text field submits the form. For other keys, `onKeyDown` gives you the key, and you check for the one you want.',
        code: '<form onSubmit={handleSubmit}>\n  <input onKeyDown={e => { if (e.key === "Escape") close(); }} />\n  <button type="submit">Send</button>\n</form>'
      },
      {
        title: 'What the browser would have done',
        body: 'A button inside a form defaults to `type="submit"`, a link navigates, and a checkbox toggles itself. React does not change any of that, so when you need different behaviour you change the attribute rather than fighting the event.',
        code: '<button type="button" onClick={cancel}>Cancel</button>\n<a href="#section" onClick={smoothScroll}>Jump</a>\n\n<button type="submit">Save</button>'
      }
    ],
    exam: 'Write a form whose submit is handled without a page reload, and say what preventDefault does.',
    outcome: 'You can attach behaviour to any element and control the browser\'s default reaction to it.'
  },
  'React · Forms': {
    goal: 'Build a form whose values live in state and are validated before use.',
    material: [
      {
        title: 'The controlled input',
        body: 'A controlled input has a `value` prop and an `onChange` handler, and React keeps the two in step. The state is the single source of truth: what the user sees is what the state says, so a form can be validated, saved and cleared from one place.',
        code: 'const [email, setEmail] = useState("");\n\n<input\n  type="email"\n  value={email}\n  onChange={e => setEmail(e.target.value)}\n/>'
      },
      {
        title: 'A form as one object of state',
        body: 'When a form has several fields, they belong in one state object and the change handler updates one key of it. The spread carries the other fields over. This keeps the form state in one place, which makes validation and submission straightforward.',
        code: 'const [form, setForm] = useState({ name: "", email: "", role: "student" });\n\nfunction handleChange(e) {\n  const { name, value } = e.target;\n  setForm(f => ({ ...f, [name]: value }));\n}\n\n<input name="name" value={form.name} onChange={handleChange} />'
      },
      {
        title: 'Reading the form on submit',
        body: 'The `FormData` object collects the values of every named field in the form, which saves walking the state. Reading it needs `form.elements` rather than `form`, because `form` is the DOM node you already have in scope and shadows the name.',
        code: 'function handleSubmit(e) {\n  e.preventDefault();\n  const data = new FormData(e.currentTarget);\n  const values = Object.fromEntries(data.entries());\n  save(values);\n}'
      },
      {
        title: 'Validation',
        body: 'Validation happens in three places. The HTML attributes give you the browser\'s own checks for free, the `pattern` and `minLength` attributes do most of the work. Then there is your own check, which is the one that decides whether the form submits.',
        code: '<input\n  type="email"\n  required\n  minLength={3}\n  pattern="[a-z]+@[a-z]+\\.[a-z]+"\n/>\n\nfunction validate(form) {\n  const errors = {};\n  if (!form.email.includes("@")) errors.email = "Not an email address";\n  return errors;\n}'
      },
      {
        title: 'Showing the errors',
        body: 'The error messages belong next to the fields and are tied to the inputs with `aria-describedby` and `aria-invalid`, so a screen reader announces them too. A `role="alert"` on the message makes the browser announce it the moment it appears.',
        code: '<input\n  id="email"\n  value={form.email}\n  onChange={handleChange}\n  aria-invalid={!!errors.email}\n  aria-describedby={errors.email ? "email-error" : undefined}\n/>\n{errors.email && <p id="email-error" role="alert">{errors.email}</p>}'
      },
      {
        title: 'Resetting and the disabled button',
        body: 'A submit button that is disabled until the form is valid saves the user from an error message, and it is a small piece of state worth keeping. Resetting needs the state cleared as well as the DOM, because the input is controlled by the state and the form reset does not touch it.',
        code: '<button type="submit" disabled={!isValid}>Save</button>\n\nfunction handleReset() {\n  setForm({ name: "", email: "", role: "student" });\n  setErrors({});\n}'
      }
    ],
    exam: 'Write a controlled form with two fields and one state object, and say how the error message is tied to its input.',
    outcome: 'You can build a form whose values live in one place, are validated before they are sent, and are announced properly.'
  },
  'React · Conditional Rendering': {
    goal: 'Show one thing or another, and show nothing at all when there is nothing to show.',
    material: [
      {
        title: 'The three ways',
        body: 'You can use an `if` statement before the return, a ternary inside the markup, or the `&&` operator. The `&&` form is the shortest but has a trap: if the left side is the number zero, React renders the zero, because zero is a valid child.',
        code: '{isOpen && <Panel />}\n\n// careful: count of 0 renders a "0" on the page\n{list.length && <List items={list} />}   // renders 0 when the list is empty\n\n// safe:\n{list.length > 0 && <List items={list} />}',
        chart: {
          kind: 'bar',
          title: 'The three ways to render conditionally',
          caption: 'Only one of the three can return nothing. The other two return markup with a hole in it.',
          data: [
            { label: 'Ternary', value: 1, color: '#65b2ff' },
            { label: 'Logical AND', value: 1, color: '#95ffa4' },
            { label: 'Early return', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Return early instead',
        body: 'When the branches are long, an early return is easier to read than a ternary that wraps the whole component. The guard at the top says what is not there, and the rest of the function is the normal case.',
        code: 'function Profile({ user }) {\n  if (!user) return <p>Loading...</p>;\n  if (user.banned) return <p>No access.</p>;\n\n  return (\n    <section>\n      <h2>{user.name}</h2>\n    </section>\n  );\n}'
      },
      {
        title: 'The switch',
        body: 'When there are three or more branches, a switch or a lookup object reads better than a nest of ternaries. A lookup object maps a value to the element to render, which is a very short piece of code.',
        code: 'const views = {\n  loading: <Spinner />,\n  error: <ErrorBox />,\n  ready: <Results />\n};\n\nreturn <>{views[status] ?? <Unknown />}</>;'
      },
      {
        title: 'Nothing at all',
        body: 'To render nothing, return `null`. The element and its children are not created, but the component itself is still in the tree and its effects still run, which is the difference between returning null and not rendering the component at all.',
        code: 'function Banner({ message }) {\n  if (!message) return null;\n  return <div className="banner">{message}</div>;\n}\n\n// the component is still mounted, so useEffect still runs'
      },
      {
        title: 'Class names that change',
        body: 'A conditional class name is written with a template literal and a ternary, or with the `clsx` helper. The template literal is fine for one extra class; for a list of classes that may or may not be there, a small helper keeps it readable.',
        code: '<div className={`card ${isActive ? "is-active" : ""}`}>A</div>\n\n<div className={`card ${size} ${shadow ? "has-shadow" : ""}`}>B</div>\n\n// with clsx:\n<div className={clsx("card", { "is-active": isActive, "has-shadow": shadow })}>C</div>'
      },
      {
        title: 'Keys and the lists you will render',
        body: 'When the branches come from a list, each item needs a key. The key has to be stable across renders and unique among the siblings: an index is fine for a list that never reorders, and wrong for one that does, because React reuses the DOM by key.',
        code: '{items.map(item => (\n  <Row key={item.id} item={item} />\n))}\n\n// with a condition inside:\n{items.map(item => (\n  item.visible\n    ? <Row key={item.id} item={item} />\n    : null\n))}'
      }
    ],
    exam: 'Show one of three views from a status string, render nothing for an empty list, and explain the zero trap with the && operator.',
    outcome: 'You can render any branch of a UI from state without the special cases surprising you.'
  },
  'React · Lists': {
    goal: 'Render a collection, keep the keys right and handle the empty and long cases.',
    material: [
      {
        title: 'Mapping over data',
        body: 'A list is `map` over an array producing one element per item. The key goes on the element returned by the map, and React uses it to work out what changed between renders.',
        code: 'function TrackList({ tracks }) {\n  return (\n    <ul>\n      {tracks.map(track => (\n        <li key={track.id}>{track.name}</li>\n      ))}\n    </ul>\n  );\n}'
      },
      {
        title: 'Choosing a key',
        body: 'The key has to be stable, unique among the siblings and come from the data. A database id is the right answer. The array index works only when the list never reorders, never grows in the middle and never loses items, because React reuses the DOM by position.',
        code: '// good\n{tracks.map(t => <Track key={t.id} track={t} />)}\n\n// fragile: fine only for a list that never reorders\n{tracks.map((t, i) => <Track key={i} track={t} />)}',
        chart: {
          kind: 'meters',
          title: 'How good each key is',
          caption: 'An id from the data survives every change to the list. An index does not, and neither does the value itself.',
          data: [
            { label: 'A stable id', value: 100, max: 100, color: '#95ffa4' },
            { label: 'The index', value: 30, max: 100, color: '#ffb86c' },
            { label: 'The value', value: 10, max: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The empty list',
        body: 'An empty array maps to nothing at all, so the user sees a blank space. Rendering an explicit message is nearly always better. The check goes before the map, not inside it.',
        code: 'function TrackList({ tracks }) {\n  if (tracks.length === 0) {\n    return <p className="empty">No tracks yet.</p>;\n  }\n  return <ul>{tracks.map(t => <Track key={t.id} track={t} />)}</ul>;\n}'
      },
      {
        title: 'Filtering and sorting',
        body: 'Filtering and sorting are ordinary array methods before the map. Filter first, because it is the cheaper operation, and remember that `sort` changes the array in place, so copy it first if the array is a prop.',
        code: 'const visible = tracks\n  .filter(t => t.status === "active")\n  .sort((a, b) => a.name.localeCompare(b.name));\n\n// safe copy first:\nconst sorted = [...tracks].sort((a, b) => a.name.localeCompare(b.name));'
      },
      {
        title: 'Long lists',
        body: 'A list of ten thousand rows will be slow, because React creates an element for every row. Virtualisation renders only the rows that are on screen, and the rest are replaced by a spacer of the right height. The rows need a fixed height for this to work.',
        code: 'import { FixedSizeList } from "react-window";\n\n<FixedSizeList\n  height={400}\n  width="100%"\n  itemCount={rows.length}\n  itemSize={48}\n  itemData={rows}\n  itemRenderer={({ index, style }) => <Row style={style} row={rows[index]} />}\n/>'
      },
      {
        title: 'Keys and state',
        body: 'The key decides which state belongs to which row. With an index key, the first row keeps its state when the list is reordered, so the wrong input shows the wrong text. This is the practical reason the index key is only safe for a static list.',
        code: '// reorder the list and the input keeps the old value\n{rows.map((row, i) => <Row key={i} row={row} />)}\n\n// with an id key the input follows its row\n{rows.map(row => <Row key={row.id} row={row} />)}'
      }
    ],
    exam: 'Render a list with stable keys, handle the empty case, and say why an index key is wrong for a list that reorders.',
    outcome: 'You can render a collection of any size and be sure React is keeping the right state with the right row.'
  },
  'React · Lifecycle': {
    goal: 'Know when a component mounts, updates and unmounts, and react at the right moment.',
    material: [
      {
        title: 'The three moments',
        body: 'A component mounts when it first appears, updates when its props or state change, and unmounts when it is removed. React calls the hooks at these moments in a fixed order, which is why hooks must not be called conditionally.',
        code: 'mount    -> the component appears\nupdate  -> props or state changed\nunmount  -> the component is removed',
        chart: {
          kind: 'bar',
          title: 'The three moments of a component',
          caption: 'Mount, update and unmount. The cleanup runs on unmount, and on every update that depends changed.',
          data: [
            { label: 'Mount', value: 1, color: '#65b2ff' },
            { label: 'Update', value: 1, color: '#95ffa4' },
            { label: 'Unmount', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The effect and its two arguments',
        body: '`useEffect` takes a function that runs after the browser has painted, and a list of dependencies. With no dependency list it runs after every render; with an empty list it runs once after the first render; with a list it runs when one of those values changes.',
        code: 'useEffect(() => {\n  console.log("after every render");\n});\n\nuseEffect(() => {\n  console.log("once, on mount");\n}, []);\n\nuseEffect(() => {\n  console.log("when id changes", id);\n}, [id]);'
      },
      {
        title: 'The cleanup function',
        body: 'An effect may return a function, and React calls it before the next run and again when the component unmounts. It is where the subscription is cancelled and the timer is cleared. Without it, every re-render leaves another timer running.',
        code: 'useEffect(() => {\n  const id = setInterval(() => setTick(t => t + 1), 1000);\n  return () => clearInterval(id);\n}, []);'
      },
      {
        title: 'The cleanup in the strict mode',
        body: 'In development, React mounts, unmounts and remounts every component once to surface exactly this kind of bug. The effect runs, the cleanup runs, and the effect runs again. It is a development-only check, but it means the cleanup has to be correct, not just usually correct.',
        code: '// in development you will see this twice on mount:\nuseEffect(() => {\n  console.log("effect");\n  return () => console.log("cleanup");\n}, []);\n\n// effect -> cleanup -> effect'
      },
      {
        title: 'Effects are for the outside world',
        body: 'An effect is for synchronising with something outside React: a subscription, a timer, a network request, a browser API. It is not for deriving a value from props or state, because that can be computed during the render and does not need an effect at all.',
        code: '// wrong: this is just a calculation\nuseEffect(() => { setFullName(first + " " + last); }, [first, last]);\n\n// right: compute it during the render\nconst fullName = first + " " + last;'
      },
      {
        title: 'The layout effect',
        body: '`useLayoutEffect` runs before the browser paints, so it is for measuring or changing the DOM before the user sees it. `useEffect` runs after the paint, which is right for almost everything and cheaper. Use the layout effect only when a measurement has to be right the first time it is shown.',
        code: 'useLayoutEffect(() => {\n  const height = ref.current.offsetHeight;\n  setHeight(height);\n}, [children]);\n\n// useLayoutEffect runs before the paint\n// useEffect runs after it'
      }
    ],
    exam: 'Say when an effect runs for each of the three dependency list forms, and write an effect with a correct cleanup.',
    outcome: 'You can hook a component up to the world outside it, and let it go cleanly when it goes away.'
  },
  'React · Hooks': {
    goal: 'Use the hooks properly, with their rules understood.',
    material: [
      {
        title: 'The rules of hooks',
        body: 'There are two rules and they are not advice. Call hooks only at the top level of a component or a custom hook, never inside a condition, a loop or a nested function. Call them only from a function whose name starts with `use`. React relies on the order of the calls, not on names, and the second rule is what makes the linter able to check the first.',
        code: '// wrong: the hook count changes between renders\nif (isOpen) {\n  const [x, setX] = useState(0);\n}\n\n// right: always call, then decide what to do with it\nconst [x, setX] = useState(0);\nif (isOpen) { /* ... */ }',
        chart: {
          kind: 'bar',
          title: 'The rules of hooks',
          caption: 'Two rules, and both of them exist so the order of the calls can be the same on every render.',
          data: [
            { label: 'Only at the top level', value: 1, color: '#95ffa4' },
            { label: 'Only in a function component', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'useState',
        body: '`useState` returns the current value and a setter. A value that is an object must be replaced, not edited, so the setter takes the next value. The functional form is what you use when the next value depends on the current one, especially in a chain of updates.',
        code: 'const [count, setCount] = useState(0);\nsetCount(c => c + 1);\n\nconst [form, setForm] = useState({ name: "" });\nsetForm(f => ({ ...f, name: "Sabbir" }));',
        video: {
          url: 'https://www.youtube.com/watch?v=TNhaISOUy6Q',
          title: '10 React hooks explained',
          author: 'Fireship',
          caption: 'The hooks you will actually reach for, and the rule that governs all of them.'
        }
      },
      {
        title: 'useEffect',
        body: 'The effect runs after the render. Its dependency list decides when. The cleanup function runs before the next run and on unmount. The most common mistake is a missing dependency, which causes an effect to read a stale value.',
        code: 'useEffect(() => {\n  const controller = new AbortController();\n  fetch(`./api/users/${id}`, { signal: controller.signal })\n    .then(r => r.json())\n    .then(setUser)\n    .catch(err => { if (err.name !== "AbortError") setError(err); });\n  return () => controller.abort();\n}, [id]);'
      },
      {
        title: 'useRef',
        body: 'A ref holds a value across renders that does not cause a render when it changes. That makes it the right place for a DOM node, a timer id, or any value the current render does not need to know about. Changing a ref does not re-render the component.',
        code: 'const inputRef = useRef(null);\n\nuseEffect(() => {\n  inputRef.current.focus();\n}, []);\n\n<input ref={inputRef} />'
      },
      {
        title: 'useMemo and useCallback',
        body: '`useMemo` remembers the result of a calculation and `useCallback` remembers a function, so their identity only changes when a dependency changes. They are for expensive work and for stable identities that a memoised child depends on. They are not free: React still has to check the dependencies every render.',
        code: 'const filtered = useMemo(\n  () => tracks.filter(t => t.status === status),\n  [tracks, status]\n);\n\nconst handleSelect = useCallback(\n  (id) => select(id),\n  [select]\n);'
      },
      {
        title: 'A custom hook',
        body: 'A custom hook is a function whose name starts with `use` and which calls other hooks. It is how you share stateful logic between components without sharing the state itself: two components can each call `useToggle()` and get their own independent value.',
        code: 'function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = useCallback(() => setOn(o => !o), []);\n  return [on, toggle];\n}\n\nconst [open, toggleOpen] = useToggle();'
      }
    ],
    exam: 'Name the two rules of hooks, say what useRef is for that useState is not, and write a custom hook.',
    outcome: 'You can use any hook without breaking the rules, and you can pull shared behaviour into a hook of your own.'
  },
  'React · Styling': {
    goal: 'Style a component so the styles stay local and the markup stays clean.',
    material: [
      {
        title: 'Class names and the cascade',
        body: 'A class name is the ordinary way to style a component. The cascade means the styles are global, so a name like `.title` will match anywhere on the page. Prefixing the names with the component, `.card__title`, keeps them from colliding with another `.title` somewhere else.',
        code: '/* styles.css */\n.card {\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 16px;\n}\n\n.card__title {\n  font-size: 1.125rem;\n  margin: 0 0 8px;\n}'
      },
      {
        title: 'CSS modules',
        body: 'A CSS module gives every class a generated unique name, so nothing can collide and you can use plain descriptive names. The import gives you an object of names and you use the bracket syntax to refer to them.',
        code: '/* Card.module.css */\n.title { font-size: 1.125rem; }\n\n/* Card.jsx */\nimport styles from "./Card.module.css";\n\n<h2 className={styles.title}>{title}</h2>'
      },
      {
        title: 'Inline styles',
        body: 'The `style` prop takes an object with camelCase keys, and a number is read as pixels. It is the right choice for a value that comes from data, because it is computed in JavaScript. It is the wrong choice for anything a stylesheet can express, because inline styles cannot be overridden by a class and cannot hold a hover state.',
        code: '<div style={{ width: `${percent}%`, backgroundColor: color }} />\n\n// wrong for design decisions:\n<div style={{ padding: 16, borderRadius: 12 }} />'
      },
      {
        title: 'The cascade layers and custom properties',
        body: 'A CSS custom property is a value you define once and reuse, and it is how a theme is built. Setting `--brand` on `:root` and reading it everywhere means changing one line restyles the site. The value is inherited, so a nested component can override it locally.',
        code: ':root {\n  --brand: #2563eb;\n  --radius: 12px;\n  --space: 16px;\n}\n\n.card {\n  background: var(--brand);\n  border-radius: var(--radius);\n  padding: var(--space);\n}'
      },
      {
        title: 'Conditional classes',
        body: 'A class changes with the state, so the name is computed. A template literal handles one extra class; a small helper handles a set. The alternative, inline styles for a class-driven change, loses the hover and focus states that come with a stylesheet.',
        code: '// template literal\n<div className={`badge ${isActive ? "badge--active" : ""}`} />\n\n// helper\n<div className={clsx("badge", { "badge--active": isActive, "badge--muted": muted })} />'
      },
      {
        title: 'The layout choices',
        body: 'Flexbox lays out in one direction and is the right answer for a row of things or a column. Grid lays out in two dimensions and is the right answer for a page of cards. Choosing the simpler one for the job keeps the CSS short.',
        code: '.row {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n}\n\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 16px;\n}'
      }
    ],
    exam: 'Style a component with a scoped class name, say when an inline style is the right answer, and name the layout tool for a row and for a grid of cards.',
    outcome: 'You can style a component so that its rules do not leak and its markup stays free of noise.'
  },
  'React · State Management': {
    goal: 'Decide where state lives and how it is shared.',
    material: [
      {
        title: 'The three kinds of state',
        body: 'Local state belongs to one component and is held with `useState`. Lifted state belongs to the nearest common parent and is passed down as props. Global state belongs to the whole application and is shared through a context or a store. Most of what looks like global state is really lifted state that has been pushed too far down.',
        code: 'local    useState in one component\nlifted   useState in a parent, passed as props\nglobal   a store, for things many unrelated parts need',
        chart: {
          kind: 'pie',
          title: 'The three kinds of state',
          caption: 'Local state belongs to one component, lifted state belongs to the nearest common parent, and server state belongs to the server and is fetched.',
          data: [
            { label: 'Local', value: 1, color: '#65b2ff' },
            { label: 'Lifted', value: 1, color: '#95ffa4' },
            { label: 'Server', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Context',
        body: 'Context passes a value down the tree without the intermediate components having to accept it as a prop. It is right for things that are the same everywhere, like the current user or the theme. It is wrong for things that change often, because every consumer re-renders when the value changes.',
        code: 'const ThemeContext = createContext("light");\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value="dark">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\n\nconst theme = useContext(ThemeContext);'
      },
      {
        title: 'A reducer',
        body: 'A reducer holds the state and a function that says how each action changes it. The two are separate, so the change logic can be tested on its own, and every change goes through the same named action, which makes the flow easy to follow.',
        code: 'function reducer(state, action) {\n  switch (action.type) {\n    case "added":\n      return { ...state, items: [...state.items, action.item] };\n    case "removed":\n      return { ...state, items: state.items.filter(i => i.id !== action.id) };\n    default:\n      return state;\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, { items: [] });'
      },
      {
        title: 'A store',
        body: 'A store keeps the state outside the tree and gives any component a way to read it and to send actions. This is the answer when many unrelated parts of the application need the same data, and when that data changes often. Zustand and Redux are the two most used.',
        code: 'import { create } from "zustand";\n\nconst useCart = create(set => ({\n  items: [],\n  add: item => set(state => ({ items: [...state.items, item] })),\n  remove: id => set(state => ({ items: state.items.filter(i => i.id !== id) }))\n}));\n\nfunction Cart() {\n  const items = useCart(s => s.items);\n}'
      },
      {
        title: 'Server data is not client state',
        body: 'Data that lives on a server is fetched and cached, and it has its own lifecycle: it is stale, it is refetched, it fails. A library such as TanStack Query handles that, with a cache keyed by the request, background refetching and a loading and error state per query.',
        code: 'const { data, isLoading, error } = useQuery({\n  queryKey: ["tracks"],\n  queryFn: () => fetch("./api/tracks").then(r => r.json())\n});\n\nif (isLoading) return <Spinner />;\nif (error) return <ErrorBox />;'
      },
      {
        title: 'Choosing',
        body: 'Start with local state and lift it when two components need it. Reach for context when the value is the same everywhere. Reach for a store when many unrelated parts need it and it changes often. Reach for a query library when the data comes from a server. The common mistake is a global store used for everything, which makes every component a subscriber to everything.',
        code: 'one component          -> useState\ntwo siblings            -> lift to the parent\nthe same everywhere     -> context\nmany parts, changes often -> a store\ndata from a server      -> a query library',
        chart: {
          kind: 'pie',
          title: 'Where state should live',
          caption: 'The rule is to keep the state as low in the tree as it can be while still reaching everything that needs it.',
          data: [
            { label: 'Local state', value: 60, color: '#95ffa4' },
            { label: 'Context', value: 25, color: '#65b2ff' },
            { label: 'A store', value: 15, color: '#ffb86c' }
          ]
        }
      },
    ],
    exam: 'Say where you would put a piece of state in three different situations, and explain why context is a poor fit for data that changes often.',
    outcome: 'You can choose the right place for state and the right tool to move it, instead of putting everything in one global store.'
  }
};
