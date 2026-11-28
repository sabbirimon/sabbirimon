/**
 * The TypeScript track.
 *
 * The exercises follow the w3schools TypeScript topic list: the basic
 * types first, then the ones that change how a program is written,
 * and then the parts of the language that only exist because of the
 * type system.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'typescript';
const C = 'TypeScript · ';

const exercises = [
  exercise({
    id: 'ts-01-type-annotation', title: 'Annotate a variable', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'TypeScript lets you say what a variable holds. Declare a variable named `total` that holds the number 42 and annotate it with the type `number`.',
    words: ['let', 'total', 'number'], shapes: ['let\\s+total\\s*:\\s*number\\s*=\\s*42']
  }),
  exercise({
    id: 'ts-02-string-annotation', title: 'Annotate a string', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Declare a variable named `greeting` that holds the string "Hello, TypeScript" and annotate it with the type `string`.',
    words: ['let', 'greeting', 'string'], shapes: ['let\\s+greeting\\s*:\\s*string\\s*=']
  }),
  exercise({
    id: 'ts-03-boolean-annotation', title: 'Annotate a boolean', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Declare a variable named `isReady` that holds the boolean `true` and annotate it with the type `boolean`.',
    words: ['isReady', 'boolean'], shapes: ['let\\s+isReady\\s*:\\s*boolean\\s*=\\s*true']
  }),
  exercise({
    id: 'ts-04-const-declaration', title: 'Declare a constant', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A `const` cannot be reassigned. Declare a constant named `PI` that holds the number 3.14159 and annotate it with the type `number`.',
    words: ['const', 'PI', 'number'], shapes: ['const\\s+PI\\s*:\\s*number\\s*=\\s*3\\.14']
  }),
  exercise({
    id: 'ts-05-infer-a-type', title: 'Let TypeScript infer the type', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'TypeScript can work out a type on its own. Declare a variable named `count` that holds the number 10 without writing any type annotation.',
    words: ['count'], shapes: ['let\\s+count\\s*=\\s*10'], avoid: ['count\\s*:\\s*number']
  }),
  exercise({
    id: 'ts-06-union-type', title: 'Write a union type', chapter: C + 'Types', language: L, xp: 20,
    brief: 'A value can be a string or a number. Declare a variable named `id` that holds the string "abc" and give it the union type `string | number`.',
    words: ['id', 'string', 'number'], shapes: ['id\\s*:\\s*string\\s*\\|\\s*number']
  }),
  exercise({
    id: 'ts-07-type-alias', title: 'Name a type', chapter: C + 'Types', language: L, xp: 20,
    brief: 'A type alias gives a name to a type. Create a type called `Id` that is the union of `string` and `number`, then declare a variable named `userId` of that type holding the number 7.',
    words: ['type', 'Id', 'number'], shapes: ['type\\s+Id\\s*=\\s*string\\s*\\|\\s*number']
  }),
  exercise({
    id: 'ts-08-interface', title: 'Describe an object with an interface', chapter: C + 'Types', language: L, xp: 20,
    brief: 'An interface describes the shape of an object. Declare an interface called `User` with a `name` property of type `string` and an `age` property of type `number`.',
    words: ['interface', 'User', 'name', 'string', 'age', 'number'], shapes: ['interface\\s+User\\s*\\{']
  }),
  exercise({
    id: 'ts-09-optional-property', title: 'Mark a property optional', chapter: C + 'Types', language: L, xp: 20,
    brief: 'A property that may be missing is marked with a question mark. Declare an interface called `Profile` with a required `username` of type `string` and an optional `nickname` of type `string`.',
    words: ['interface', 'Profile', 'username', 'nickname'], shapes: ['nickname\\??\\s*:\\s*string']
  }),
  exercise({
    id: 'ts-10-readonly-property', title: 'Mark a property read-only', chapter: C + 'Types', language: L, xp: 20,
    brief: 'A read-only property cannot be changed after the object is made. Declare an interface called `Config` with a read-only `version` of type `string`.',
    words: ['interface', 'Config', 'readonly', 'version'], shapes: ['readonly\\s+version\\s*:\\s*string']
  }),
  exercise({
    id: 'ts-11-generic-function', title: 'Write a generic function', chapter: C + 'Generics', language: L, xp: 25,
    brief: 'A generic function works for any type. Write a function called `first` that takes an array and returns its first item, using the type parameter `T`.',
    words: ['function', 'first', 'T'], shapes: ['function\\s+first\\s*<\\s*T\\s*>\\s*\\(']
  }),
  exercise({
    id: 'ts-12-generic-constraint', title: 'Constrain a type parameter', chapter: C + 'Generics', language: L, xp: 25,
    brief: 'A constraint says what the type parameter must have. Write a function called `longest` that takes an array of strings and returns the longest one, constraining `T` to `string`.',
    words: ['function', 'longest', 'extends', 'string'], shapes: ['<\\s*T\\s+extends\\s+string\\s*>']
  }),
  exercise({
    id: 'ts-13-enum', title: 'Declare an enum', chapter: C + 'Types', language: L, xp: 20,
    brief: 'An enum names a set of values. Declare an enum called `Direction` with the members `Up`, `Down`, `Left` and `Right`.',
    words: ['enum', 'Direction', 'Up', 'Down', 'Left', 'Right'], shapes: ['enum\\s+Direction\\s*\\{']
  }),
  exercise({
    id: 'ts-14-type-guard', title: 'Narrow a type', chapter: C + 'Types', language: L, xp: 25,
    brief: 'A type guard tells the compiler what a value really is. Write a function called `isString` that takes an unknown value and returns a boolean, checking that it is a string.',
    words: ['function', 'isString', 'boolean'], shapes: ['typeof\\s+\\w+\\s*===\\s*[\'"]string[\'"]']
  }),
  exercise({
    id: 'ts-15-type-assertion', title: 'Assert a type', chapter: C + 'Types', language: L, xp: 20,
    brief: 'A type assertion tells the compiler to treat a value as another type. Write a constant named `value` that holds the string "42" and asserts it as `unknown` first.',
    words: ['value', 'unknown'], shapes: ['as\\s+unknown']
  }),
  exercise({
    id: 'ts-16-class-with-types', title: 'Type the fields of a class', chapter: C + 'Classes', language: L, xp: 20,
    brief: 'Class fields can be typed like anything else. Declare a class called `Account` with a field `balance` of type `number` and a field `owner` of type `string`.',
    words: ['class', 'Account', 'balance', 'number', 'owner', 'string'], shapes: ['class\\s+Account\\s*\\{']
  }),
  exercise({
    id: 'ts-17-constructor-and-methods', title: 'Add a constructor and a method', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'A constructor sets the fields up and a method does the work. Write a class called `Counter` with a private `count` of type `number`, a constructor that takes a `number`, and an `increment` method that returns a `number`.',
    words: ['class', 'Counter', 'constructor', 'increment', 'number'], shapes: ['constructor\\s*\\(']
  }),
  exercise({
    id: 'ts-18-access-modifiers', title: 'Control who can reach a member', chapter: C + 'Classes', language: L, xp: 20,
    brief: 'Access modifiers say whether a member is public, private or protected. Declare a class called `Wallet` with a `private` field `balance` of type `number` and a `public` field `owner` of type `string`.',
    words: ['class', 'Wallet', 'private', 'public', 'balance', 'owner'], shapes: ['private\\s+balance', 'public\\s+owner']
  }),
  exercise({
    id: 'ts-19-implements-interface', title: 'Implement an interface', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'A class can promise to match an interface. Declare an interface called `Shape` with a `area` method that returns a `number`, then declare a class called `Square` that implements `Shape`.',
    words: ['interface', 'Shape', 'class', 'Square', 'implements', 'area', 'number'], shapes: ['class\\s+Square\\s+implements\\s+Shape']
  }),
  exercise({
    id: 'ts-20-abstract-class', title: 'Write an abstract class', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'An abstract class cannot be made on its own. Declare an abstract class called `Vehicle` with an abstract method `start` that returns a `string`.',
    words: ['abstract', 'class', 'Vehicle', 'start', 'string'], shapes: ['abstract\\s+class\\s+Vehicle']
  }),
  exercise({
    id: 'ts-21-function-typing', title: 'Type a function', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A function can be given a type of its own. Declare a type called `Formatter` that takes a `number` and returns a `string`, then declare a constant `format` of that type.',
    words: ['type', 'Formatter', 'number', 'string'], shapes: ['\\(.*number.*\\)\\s*=>\\s*string']
  }),
  exercise({
    id: 'ts-22-optional-parameter', title: 'Make a parameter optional', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A parameter that may be left out is marked with a question mark. Write a function called `greet` that takes a `name` of type `string` and an optional `greeting` of type `string`.',
    words: ['function', 'greet', 'greeting', 'string'], shapes: ['greeting\\?\\s*:\\s*string']
  }),
  exercise({
    id: 'ts-23-rest-parameter', title: 'Collect the rest of the arguments', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A rest parameter gathers the arguments that are left over. Write a function called `sum` that takes a rest parameter of type `number[]` and returns a `number`.',
    words: ['function', 'sum', 'number'], shapes: ['\\.\\.\\w+\\s*:\\s*number\\[\\]']
  }),
  exercise({
    id: 'ts-24-overloaded-signatures', title: 'Write an overload', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'A function can be called in more than one way. Write an overload signature for a function called `parse` that takes a `string` and returns a `number`, and a second one that takes a `number` and returns a `string`.',
    words: ['function', 'parse', 'string', 'number'], shapes: ['function\\s+parse\\s*\\(']
  }),
  exercise({
    id: 'ts-25-namespace', title: 'Group code in a namespace', chapter: C + 'Modules', language: L, xp: 20,
    brief: 'A namespace keeps related code together under one name. Declare a namespace called `Utils` that exports a constant `VERSION` of type `string`.',
    words: ['namespace', 'Utils', 'VERSION', 'string'], shapes: ['namespace\\s+Utils']
  }),
  exercise({
    id: 'ts-26-module-export', title: 'Export from a module', chapter: C + 'Modules', language: L, xp: 20,
    brief: 'An export makes something available to another file. Declare a function called `add` that takes two `number` values and returns a `number`, and export it by name.',
    words: ['export', 'function', 'add', 'number'], shapes: ['export\\s+(function|const|let)\\s+add']
  }),
  exercise({
    id: 'ts-27-default-export', title: 'Export a default', chapter: C + 'Modules', language: L, xp: 20,
    brief: 'A module can have one default export. Declare a class called `ApiClient` and export it as the default export of the module.',
    words: ['export', 'default', 'class', 'ApiClient'], shapes: ['export\\s+default']
  }),
  exercise({
    id: 'ts-28-declaration-file', title: 'Declare types for a module', chapter: C + 'Modules', language: L, xp: 25,
    brief: 'A declaration file tells the compiler about something it cannot read. Declare a module called `express` and inside it declare an interface called `Request` with a `url` property of type `string`.',
    words: ['declare', 'module', 'express', 'interface', 'Request', 'url', 'string'], shapes: ['declare\\s+module']
  }),
  exercise({
    id: 'ts-29-narrowing-with-in', title: 'Narrow a union with in', chapter: C + 'Types', language: L, xp: 25,
    brief: 'The `in` operator narrows a union to the member that has a property. Write a function called `hasName` that takes a value of type `unknown` and checks whether it is an object with a `name` property.',
    words: ['function', 'hasName', 'name'], shapes: ['in\\s+\\w+']
  }),
  exercise({
    id: 'ts-30-keyof-and-indexed-access', title: 'Read the keys of a type', chapter: C + 'Types', language: L, xp: 25,
    brief: '`keyof` gives the names of the keys of a type and an indexed access gives the type of one of them. Write a type called `UserKeys` that is the `keyof` the `User` type, and a type `UserName` that is the `name` property of `User`.',
    words: ['keyof', 'UserKeys', 'UserName'], shapes: ['keyof\\s+User', 'User\\s*\\[\s*[\'"]name[\'"]\\s*\\]']
  }),
  exercise({
    id: 'ts-31-mapped-type', title: 'Write a mapped type', chapter: C + 'Types', language: L, xp: 30,
    brief: 'A mapped type builds a new type from the keys of another. Write a type called `ReadonlyUser` that makes every property of `User` read-only.',
    words: ['ReadonlyUser', 'readonly'], shapes: ['\\{\\s*\\[\\s*K\\s+in\\s+keyof']
  }),
  exercise({
    id: 'ts-32-conditional-type', title: 'Write a conditional type', chapter: C + 'Types', language: L, xp: 30,
    brief: 'A conditional type picks one type or the other based on a condition. Write a type called `IsString` that returns `true` when the type is `string` and `false` otherwise.',
    words: ['IsString', 'true', 'false'], shapes: ['extends\\s+string\\s*\\?']
  }),
  exercise({
    id: 'ts-33-async-function', title: 'Write an async function', chapter: C + 'Async', language: L, xp: 25,
    brief: 'An async function always returns a promise. Write an async function called `loadUser` that takes an `id` of type `string` and returns a `Promise<User>`.',
    words: ['async', 'function', 'loadUser', 'Promise', 'User'], shapes: ['async\\s+function\\s+loadUser']
  }),
  exercise({
    id: 'ts-34-await-a-promise', title: 'Wait for a promise', chapter: C + 'Async', language: L, xp: 20,
    brief: '`await` waits for a promise to settle. Write an async function called `getAll` that awaits a `Promise<User[]>` and returns the array of users.',
    words: ['async', 'getAll', 'await'], shapes: ['await\\s+\\w+']
  }),
  exercise({
    id: 'ts-35-promise-all', title: 'Wait for many promises', chapter: C + 'Async', language: L, xp: 25,
    brief: '`Promise.all` waits for a list of promises together. Write a function called `loadAll` that takes an array of promises and returns the result of `Promise.all`.',
    words: ['Promise', 'all', 'loadAll'], shapes: ['Promise\\.all']
  }),
  exercise({
    id: 'ts-36-try-catch-types', title: 'Catch an error with a type', chapter: C + 'Async', language: L, xp: 20,
    brief: 'In a catch block the error is `unknown` unless you say otherwise. Write a function called `safeParse` that takes a `string` and catches an error, using `unknown` in the catch clause.',
    words: ['safeParse', 'catch', 'unknown'], shapes: ['catch\\s*\\(\\s*\\w+\\s*:\\s*unknown\\s*\\)']
  })
];

await writeTrack('typescript', exercises);
