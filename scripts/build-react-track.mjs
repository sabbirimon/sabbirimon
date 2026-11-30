/**
 * The React track.
 *
 * The exercises follow the w3schools React topic list: JSX and components
 * first, then props, state and events, then the parts that make an
 * interface feel alive — conditional rendering, lists, forms — and then
 * the hooks and the ways a bigger app keeps its state straight.
 *
 * Every exercise is written as TSX, because that is how React is written
 * in real projects: the markup and the types live in the same file.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'tsx';
const C = 'React · ';

const exercises = [
  /* -- JSX and components ------------------------------------------ */
  exercise({
    id: 'react-01-render-a-component', title: 'Render a component', chapter: C + 'Components', language: L, xp: 15,
    brief: 'A React component is a function that returns JSX. Write a function called `Welcome` that takes no arguments and returns a `<h1>` element holding the text "Hello React".',
    labels: {"function\\s+Welcome\\s*\\(\\s*\\)": "Declare Welcome with no parameters", "return[ \\t]*(?:\\(\\s*)?<h1>\\s*Hello React\\s*</h1>": "Return an h1 containing Hello React"},
    solution: "function Welcome() {\n  return <h1>Hello React</h1>;\n}",
    words: ['function', 'Welcome', 'return'], shapes: ["function\\s+Welcome\\s*\\(\\s*\\)", "return[ \\t]*(?:\\(\\s*)?<h1>\\s*Hello React\\s*</h1>"]
  }),
  exercise({
    id: 'react-02-build-a-parent-and-child', title: 'Build a parent and a child', chapter: C + 'Components', language: L, xp: 20,
    brief: 'A parent component places another component inside it. Write a function called `Parent` that returns a `<div>` containing a `<Child />` element, and a function called `Child` that returns a `<span>` with the text "Hi".',
    solution: "function Child() {\n  return <span>Hi</span>;\n}\nfunction Parent() {\n  return <div><Child /></div>;\n}",
    words: ['Parent', 'Child'], shapes: ['function\\s+Parent\\s*\\(', 'function\\s+Child\\s*\\(', '<Child\\s*/>']
  }),
  exercise({
    id: 'react-03-render-a-fragment', title: 'Wrap without a DOM node', chapter: C + 'JSX', language: L, xp: 20,
    brief: 'A fragment lets a component return more than one element with no extra tag. Write a function called `Pair` that returns a fragment with a `<h2>` and a `<p>` inside it.',
    labels: {"function\\s+Pair\\s*\\(": "Declare the Pair component", "<(?:>|(?:React\\.)?Fragment\\s*>)": "Group the elements in a fragment", "<h2\\b": "Include an h2 heading", "<p\\b": "Include a paragraph"},
    solution: "function Pair() {\n  return <><h2>Practice</h2><p>Try this exercise.</p></>;\n}",
    words: ["Pair"], shapes: ["function\\s+Pair\\s*\\(", "<(?:>|(?:React\\.)?Fragment\\s*>)", "<h2\\b", "<p\\b"]
  }),
  /* -- props -------------------------------------------------------- */
  exercise({
    id: 'react-04-send-values-with-props', title: 'Send values with props', chapter: C + 'Props', language: L, xp: 20,
    brief: 'Props are the values a parent hands to a child. Write a function called `Badge` that takes a prop called `label` and returns a `<span>` that shows the `label` value.',
    words: ['props', 'label'], shapes: ['function\\s+Badge\\s*\\(', 'props\\.label']
  }),
  exercise({
    id: 'react-05-pass-props-down', title: 'Pass props down the tree', chapter: C + 'Props', language: L, xp: 20,
    brief: 'A parent passes a value down by putting it on the child element. Write a function called `Page` that returns a `<section>` containing `<Article title="Hello" />`, and a function called `Article` that returns an `<h1>` showing `props.title`.',
    words: ['Page', 'Article', 'props', 'title'], shapes: ['function\\s+Page\\s*\\(', 'function\\s+Article\\s*\\(', '<Article[^>]*title=']
  }),
  exercise({
    id: 'react-06-render-children', title: 'Render the children prop', chapter: C + 'Props', language: L, xp: 20,
    brief: 'A wrapper component can render whatever markup sits between its opening and closing tags. Write a function called `Card` that takes a `props` argument and returns a `<div>` element that wraps `props.children` inside it.',
    words: ['Card', 'props', 'children'], shapes: ['function\\s+Card\\s*\\(', 'props\\.children']
  }),
  /* -- state -------------------------------------------------------- */
  exercise({
    id: 'react-07-hold-a-value-in-state', title: 'Hold a value in state', chapter: C + 'State', language: L, xp: 20,
    brief: 'The `useState` hook gives a component a value it can change. Write a function called `Counter` that calls `useState` for `count` and `setCount` and returns a `<p>` showing the count.',
    words: ['useState', 'count', 'setCount'], shapes: ['function\\s+Counter\\s*\\(', 'const\\s*\\[\\s*count\\s*,\\s*setCount\\s*\\]\\s*=\\s*useState']
  }),
  exercise({
    id: 'react-08-update-state-from-the-old-value', title: 'Update state from the old value', chapter: C + 'State', language: L, xp: 25,
    brief: 'When the next value depends on the old one, pass a function to the setter. Write a function called `Ticker` that keeps a `count` in state and calls `setCount` with a function that adds one to the current count.',
    words: ['useState', 'count', 'setCount'], shapes: ['function\\s+Ticker\\s*\\(', 'setCount\\s*\\(\\s*\\(\\s*\\w+\\s*\\)\\s*=>']
  }),
  exercise({
    id: 'react-09-hold-two-values-in-state', title: 'Hold two values in one state', chapter: C + 'State', language: L, xp: 20,
    brief: 'One `useState` call can hold an object with two fields. Write a function called `Form` that keeps an object state called `form` with the fields `name` and `email`, and returns a `<form>`.',
    words: ['useState', 'form', 'name', 'email'], shapes: ['function\\s+Form\\s*\\(', 'const\\s*\\[\\s*form\\s*,\\s*setForm\\s*\\]\\s*=\\s*useState', '<form']
  }),
  exercise({
    id: 'react-10-change-one-field-of-an-object', title: 'Change one field of an object', chapter: C + 'State', language: L, xp: 25,
    brief: 'Updating one field of an object state means spreading the old object first. Write a function called `Form` that keeps a `form` object in state and calls `setForm` with a spread of the current `form` and a new `name`.',
    words: ['useState', 'form', 'setForm', 'name'], shapes: ['function\\s+Form\\s*\\(', '\\.\\.\\.form']
  }),
  exercise({
    id: 'react-11-toggle-a-boolean-in-state', title: 'Toggle a boolean in state', chapter: C + 'State', language: L, xp: 20,
    brief: 'A boolean state flips between true and false. Write a function called `Toggle` that keeps an `open` boolean in state, gives a `<button>` an `onClick` handler that flips it, and renders the `open` value.',
    words: ['useState', 'open', 'onClick'], shapes: ['function\\s+Toggle\\s*\\(', 'const\\s*\\[\\s*open\\s*,\\s*setOpen\\s*\\]\\s*=\\s*useState']
  }),

  /* -- events -------------------------------------------------------- */
  exercise({
    id: 'react-12-change-state-on-a-click', title: 'Change state on a click', chapter: C + 'Events', language: L, xp: 20,
    brief: 'An `onClick` handler runs a function when a button is pressed. Write a function called `Counter` that keeps a `count` in state and gives a `<button>` an `onClick` handler that calls `setCount`.',
    words: ['useState', 'count', 'setCount', 'onClick'], shapes: ['function\\s+Counter\\s*\\(', '<button[^>]*onClick']
  }),

  /* -- forms -------------------------------------------------------- */
  exercise({
    id: 'react-13-handle-a-change-event', title: 'Handle a change event', chapter: C + 'Forms', language: L, xp: 20,
    brief: 'An input reports every keystroke through `onChange`. Write a function called `Search` that keeps a `query` string in state and gives an `<input>` an `onChange` handler that stores the event target value.',
    words: ['useState', 'query', 'onChange', 'input'], shapes: ['function\\s+Search\\s*\\(', '<input[^>]*onChange']
  }),
  exercise({
    id: 'react-14-control-an-input-value', title: 'Control an input value', chapter: C + 'Forms', language: L, xp: 20,
    brief: 'A controlled input shows the state it is given. Write a function called `Search` that keeps a `query` string in state and gives an `<input>` a `value` attribute holding `query`.',
    words: ['useState', 'query', 'value'], shapes: ['function\\s+Search\\s*\\(', '<input[^>]*value']
  }),
  exercise({
    id: 'react-15-submit-a-form', title: 'Submit a form', chapter: C + 'Forms', language: L, xp: 25,
    brief: 'A form can be handled without reloading the page. Write a function called `Signup` that keeps a `email` string in state, gives a `<form>` an `onSubmit` handler that calls `preventDefault`, and returns a `<button>` with a `type` of "submit".',
    words: ['useState', 'email', 'onSubmit', 'preventDefault'], shapes: ['function\\s+Signup\\s*\\(', '<form[^>]*onSubmit']
  }),
  /* -- conditional rendering ---------------------------------------- */
  exercise({
    id: 'react-16-render-conditionally', title: 'Render one thing or the other', chapter: C + 'Conditional Rendering', language: L, xp: 20,
    brief: 'A conditional expression picks what JSX shows. Write a function called `Status` that takes a prop called `isActive` and returns a `<p>` showing "Active" when `isActive` is true and "Inactive" otherwise.',
    words: ['isActive', 'true', 'false'], shapes: ['function\\s+Status\\s*\\(', 'isActive\\s*\\?']
  }),
  exercise({
    id: 'react-17-render-nothing-when-empty', title: 'Render nothing when there is nothing', chapter: C + 'Conditional Rendering', language: L, xp: 20,
    brief: 'Returning `null` renders no markup at all. Write a function called `Empty` that takes an array called `items` and returns `null` when `items.length` is zero, otherwise a `<ul>` of the items.',
    words: ['items', 'null'], shapes: ['function\\s+Empty\\s*\\(', 'return\\s+null', 'items\\.length']
  }),
  exercise({
    id: 'react-18-hide-a-part-with-a-logical-and', title: 'Hide a part with a logical and', chapter: C + 'Conditional Rendering', language: L, xp: 25,
    brief: 'The `&&` operator hides a piece of JSX when the left side is false. Write a function called `Notice` that takes a prop called `showNotice` and renders a `<p>` only when `showNotice` is true.',
    words: ['showNotice'], shapes: ['function\\s+Notice\\s*\\(', '&&']
  }),

  /* -- lists and keys ----------------------------------------------- */
  exercise({
    id: 'react-19-give-list-items-a-key', title: 'Give every list item a key', chapter: C + 'Lists', language: L, xp: 20,
    brief: 'A key tells React which item is which. Write a function called `Row` that maps over an array called `rows` and gives each `<li>` a `key` built from the row id.',
    words: ['rows', 'map', 'key'], shapes: ['function\\s+Row\\s*\\(', '<li[^>]*key=']
  }),
  exercise({
    id: 'react-20-filter-a-list-before-mapping', title: 'Filter a list before mapping', chapter: C + 'Lists', language: L, xp: 25,
    brief: 'Filtering narrows a list down before it is rendered. Write a function called `Active` that maps over an array called `tasks` and renders only the ones whose `done` is false, giving each a `key`.',
    words: ['tasks', 'filter', 'map', 'key'], shapes: ['function\\s+Active\\s*\\(', '\\.filter\\s*\\(']
  }),
  exercise({
    id: 'react-21-sort-a-list-without-changing-the-original', title: 'Sort a list without changing the original', chapter: C + 'Lists', language: L, xp: 25,
    brief: 'Copy the array before sorting it, so the original stays as it was. Write a function called `ByName` that copies an array called `people` with the spread operator, sorts the copy by `name`, and maps over it.',
    words: ['people', 'sort', 'map'], shapes: ['function\\s+ByName\\s*\\(', '\\.\\.\\.people', '\\.sort\\s*\\(']
  }),

  /* -- lifecycle and effects ---------------------------------------- */
  exercise({
    id: 'react-22-run-an-effect-on-mount', title: 'Run an effect when the page loads', chapter: C + 'Lifecycle', language: L, xp: 20,
    brief: 'A `useEffect` hook runs after the component is on the screen. Write a function called `Clock` that calls `useEffect` with a function that logs "mounted" and an empty dependency array.',
    words: ['useEffect', 'Clock'], shapes: ['function\\s+Clock\\s*\\(', 'useEffect\\s*\\(\\s*\\(\\s*\\)\\s*=>', '\\[\\s*\\]']
  }),
  exercise({
    id: 'react-23-clean-up-an-effect', title: 'Clean up after an effect', chapter: C + 'Lifecycle', language: L, xp: 25,
    brief: 'An effect can return a function that tidies up. Write a function called `Ticker` that calls `useEffect` with a function that starts an interval and returns a function that clears that interval.',
    words: ['useEffect', 'interval'], shapes: ['function\\s+Ticker\\s*\\(', 'setInterval', 'clearInterval']
  }),
  exercise({
    id: 'react-24-run-an-effect-when-a-value-changes', title: 'Run an effect when a value changes', chapter: C + 'Lifecycle', language: L, xp: 25,
    brief: 'A dependency array says which values the effect watches. Write a function called `DocumentTitle` that keeps a `title` string in state, calls `useEffect` that sets `document.title`, and lists `title` in the dependency array.',
    words: ['useEffect', 'title', 'document'], shapes: ['function\\s+DocumentTitle\\s*\\(', 'document\\.title', '\\[\\s*title\\s*\\]']
  }),
  exercise({
    id: 'react-25-fetch-data-in-an-effect', title: 'Fetch data inside an effect', chapter: C + 'Lifecycle', language: L, xp: 25,
    brief: 'Loading data usually means an effect and a state value to hold it. Write a function called `Loader` that keeps a `data` value in state and calls `useEffect` that fetches a list and stores it with `setData`.',
    words: ['useEffect', 'data', 'setData', 'fetch'], shapes: ['function\\s+Loader\\s*\\(', 'fetch\\s*\\(']
  }),

  /* -- hooks -------------------------------------------------------- */
  exercise({
    id: 'react-26-read-a-context-value', title: 'Read a value from context', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'The `useContext` hook reads a value that a provider put into context. Write a function called `ThemeLabel` that calls `useContext` with a context called `ThemeContext` and returns a `<p>` showing the theme.',
    words: ['useContext', 'ThemeContext', 'theme'], shapes: ['function\\s+ThemeLabel\\s*\\(', 'useContext\\s*\\(\\s*ThemeContext\\s*\\)']
  }),
  exercise({
    id: 'react-27-create-a-context', title: 'Create a context', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'Context is made with the `createContext` function and a starting value that any reader gets by default. Write a context called `ThemeContext` that is created with `createContext` and the string "light" as its starting value.',
    words: ['createContext', 'ThemeContext', 'light'], shapes: ['createContext\\s*\\(', 'ThemeContext']
  }),
  exercise({
    id: 'react-28-reduce-state-with-a-reducer', title: 'Reduce state with a reducer', chapter: C + 'Hooks', language: L, xp: 30,
    brief: 'A reducer decides the next state from the current one. Write a function called `counterReducer` that takes a `state` and an `action` and returns the next state, and a function called `Counter` that uses `useReducer` with it.',
    words: ['useReducer', 'state', 'action', 'Counter'], shapes: ['function\\s+counterReducer\\s*\\(', 'useReducer\\s*\\(']
  }),
  exercise({
    id: 'react-29-dispatch-an-action', title: 'Send an action to the reducer', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'A reducer changes state when it is sent an action. Write a function called `Counter` that calls `useReducer` and gives a `<button>` an `onClick` handler that dispatches an action with a `type` of "increment".',
    words: ['useReducer', 'dispatch', 'onClick', 'increment'], shapes: ['function\\s+Counter\\s*\\(', 'dispatch\\s*\\(']
  }),
  exercise({
    id: 'react-30-keep-a-value-in-a-ref', title: 'Keep a value in a ref', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'A ref holds a value that changes without causing a re-render. Write a function called `Input` that calls `useRef` for an element called `inputRef` and gives the `<input>` a `ref` of `inputRef`.',
    words: ['useRef', 'inputRef'], shapes: ['function\\s+Input\\s*\\(', 'useRef\\s*\\(', 'ref=\\{inputRef\\}']
  }),
  exercise({
    id: 'react-31-remember-a-calculated-value', title: 'Remember a calculated value', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'The `useMemo` hook keeps a calculated value until its inputs change. Write a function called `Report` that calls `useMemo` for a `total` built from a `rows` array and a `price` number, and returns a `<p>` showing the total.',
    words: ['useMemo', 'total', 'rows', 'price'], shapes: ['function\\s+Report\\s*\\(', 'useMemo\\s*\\(']
  }),
  exercise({
    id: 'react-32-remember-a-handler', title: 'Remember a handler between renders', chapter: C + 'Hooks', language: L, xp: 25,
    brief: 'The `useCallback` hook keeps the same function between renders. Write a function called `Toolbar` that calls `useCallback` for a handler called `onSave` and returns a `<button>` with an `onClick` of `onSave`.',
    words: ['useCallback', 'onSave', 'onClick'], shapes: ['function\\s+Toolbar\\s*\\(', 'useCallback\\s*\\(']
  }),

  /* -- styling and state management --------------------------------- */
  exercise({
    id: 'react-33-style-a-component-inline', title: 'Style a component inline', chapter: C + 'Styling', language: L, xp: 20,
    brief: 'A `style` attribute takes an object of CSS values. Write a function called `Box` that returns a `<div>` whose `style` attribute sets the background colour to "lightblue".',
    words: ['Box', 'style'], shapes: ['function\\s+Box\\s*\\(', 'style=\\{\\{', 'backgroundColor']
  }),
  exercise({
    id: 'react-34-style-a-component-with-a-class', title: 'Style a component with a class name', chapter: C + 'Styling', language: L, xp: 20,
    brief: 'React uses the `className` attribute where plain HTML uses `class`, so a stylesheet can target the element. Write a function called `Alert` that returns a `<div>` element with a `className` of "alert" on it.',
    words: ['Alert', 'className'], shapes: ['function\\s+Alert\\s*\\(', 'className=']
  }),
  exercise({
    id: 'react-35-lift-state-up-to-the-parent', title: 'Lift state up to the parent', chapter: C + 'State Management', language: L, xp: 30,
    brief: 'Two children that share a value need the state to live in their parent. Write a function called `Parent` that keeps a `count` in state, passes `count` and a `setCount` handler down as props, and renders two `<Child />` elements.',
    words: ['Parent', 'Child', 'count', 'setCount', 'props'], shapes: ['function\\s+Parent\\s*\\(', 'function\\s+Child\\s*\\(', '<Child[^>]*setCount=']
  }),
  exercise({
    id: 'react-36-share-a-value-through-a-provider', title: 'Share a value through a provider', chapter: C + 'State Management', language: L, xp: 30,
    brief: 'A provider puts a value into context for the whole tree. Write a function called `Provider` that renders a `<ThemeContext.Provider>` element with the `value` prop set to "dark".',
    words: ['Provider', 'ThemeContext', 'value'], shapes: ['function\\s+Provider\\s*\\(', 'ThemeContext\\.Provider']
  })
];

await writeTrack('react', exercises);
