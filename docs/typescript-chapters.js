/**
 * The TypeScript Lab chapters.
 *
 * The TypeScript path in seven chapters, following the shape of the
 * language: what the compiler adds, the types, the generics, the classes,
 * the functions, the modules and the async model.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const TYPESCRIPT_COURSE = {
  name: 'The TypeScript Bench',
  level: 'Intermediate',
  hours: 'About 35 hours',
  free: true,
  topics: [
    'What the compiler adds on top of JavaScript',
    'The primitive types and how to narrow them',
    'Interfaces, type aliases and object shapes',
    'Unions, intersections and narrowing',
    'Generics and the constraints on them',
    'Classes, access modifiers and inheritance',
    'Functions: overloads, defaults and rest arguments',
    'Modules and the import and export forms',
    'Typing promises and the async model',
    'The compiler settings that catch bugs early'
  ],
  outcome: 'Write JavaScript that the compiler understands, so the mistakes you would have shipped are caught before the code runs.',
  needs: 'You need to know JavaScript already. TypeScript is a superset of JavaScript, so everything you know still works.',
  tools: [
    {
      name: 'TypeScript',
      purpose: 'The compiler and the language itself. It is a plain npm package, it runs anywhere Node runs, and it is what checks every type you write.',
      download: 'https://www.typescriptlang.org/download/',
      linkText: 'Free from typescriptlang.org',
      tutorial: [
        'Install it in the project with "npm install --save-dev typescript".',
        'Write a tsconfig.json with "strict": true, which turns on every safe check at once.',
        'Run the compiler in watch mode with "npx tsc --watch" so errors appear as you type.',
        'Run "npx tsc --noEmit" to check the whole project without writing any files.',
        'Open the folder in VS Code and the same checks run in the editor, with the error shown on the line.'
      ],
      code: 'npm install --save-dev typescript\nnpx tsc --noEmit     check everything\nnpx tsc --watch      check as you type\n\n// tsconfig.json\n{ "compilerOptions": { "strict": true, "target": "ES2022", "module": "ESNext" } }'
    },
    {
      name: 'VS Code',
      purpose: 'The editor that understands TypeScript natively. The type errors, the go-to-definition and the rename all come from the same language service the compiler uses.',
      download: 'https://code.visualstudio.com/download',
      linkText: 'Free from code.visualstudio.com',
      tutorial: [
        'Install it and open a folder that contains a tsconfig.json.',
        'Open a .ts file and hover over a variable to see its inferred type.',
        'Use F12 to jump to the definition of a symbol, and F2 to rename it everywhere.',
        'Put the cursor on an error in the Problems panel to jump straight to it.',
        'Right-click a file and choose "Go to File", then use the outline to see the shape of a file.'
      ],
      code: 'F12    go to definition\nF2     rename everywhere\nCtrl+Space   see what a type offers\n\nHover over a value to read its inferred type.'
    },
    {
      name: 'ts-node and the runtime',
      purpose: 'Running a TypeScript file directly, without a separate build step, so a small script can be tried in one command.',
      download: 'https://www.npmjs.com/package/ts-node',
      linkText: 'Free from npmjs.com',
      tutorial: [
        'Install it with "npm install --save-dev ts-node".',
        'Run a file with "npx ts-node src/server.ts".',
        'Use "--transpile-only" when you want it fast and the types are already checked.',
        'For a server that restarts on a change, add "ts-node-dev" as a dev dependency.',
        'Remember that ts-node does not type check by default in transpile mode, so keep "tsc --noEmit" in your checks.'
      ],
      code: 'npx ts-node src/server.ts\nnpx ts-node --transpile-only src/bench.ts\nnpx ts-node-dev --respawn src/server.ts\n\nnpm run check   ->  tsc --noEmit'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const TYPESCRIPT_CHAPTERS = {
  'TypeScript · Basics': {
    goal: 'Understand what the compiler does with your JavaScript and run a TypeScript file.',
    material: [
      {
        title: 'TypeScript is a superset',
        body: 'Every valid JavaScript file is a valid TypeScript file. TypeScript adds a type system on top and removes it again when it emits JavaScript, so nothing about the runtime changes. The compiler checks your types and then throws them away, which is why the output runs anywhere JavaScript runs.',
        code: '// input.ts\nconst greet = (name: string): string => `Hello ${name}`;\n\n// output.js — the types are gone\ngreet = (name) => `Hello ${name}`;'
      },
      {
        title: 'The compiler and the config file',
        body: 'The compiler is driven by tsconfig.json, and the setting that matters most is `strict`. It turns on the null checks, the implicit any errors and the missing-property checks all at once. A project without `strict` is a project where the compiler mostly does nothing.',
        code: '// tsconfig.json\n{\n  "compilerOptions": {\n    "strict": true,\n    "target": "ES2022",\n    "module": "ESNext",\n    "moduleResolution": "bundler",\n    "outDir": "dist"\n  },\n  "include": ["src"]\n}'
      },
      {
        title: 'The three places a type goes',
        body: 'A type annotation can sit on a parameter, on a return type or on a variable. Parameters and returns are worth annotating always, because they are the contract other code depends on. A variable annotation is often unnecessary, because the compiler can work the type out from the value you gave it.',
        code: 'function add(a: number, b: number): number {\n  return a + b;\n}\n\nconst total: number = add(2, 3);   // the annotation is optional here\nconst message = "hello";           // inferred as string'
      },
      {
        title: 'Running a file',
        body: 'You have three options. `tsc` compiles the whole project to JavaScript in the outDir, `ts-node` runs a single file straight away, and a bundler or a framework handles it for you. For learning, `tsc --noEmit` to check and `ts-node` to run is the quickest loop.',
        code: 'npx tsc --noEmit        check, write nothing\nnpx tsc                 build into dist/\nnpx ts-node src/app.ts   run one file'
      },
      {
        title: 'What strict turns on',
        body: 'The strict flag is a bundle. `strictNullChecks` says a value cannot be null unless you say so, `noImplicitAny` refuses to guess a type when it cannot infer one, and `strictFunctionTypes` stops a function accepting a wider type than it should. Together they catch the majority of real bugs.',
        code: 'strictNullChecks   null and undefined are their own types\nnoImplicitAny      an untyped parameter is an error\nstrictFunctionTypes   parameter types are checked contravariantly\n\n// without strictNullChecks:\nfunction len(s: string) { return s.length; }\nlen(undefined);   // no error. With it, an error.',
        chart: {
          kind: 'bar',
          title: 'Five checks enabled by strict',
          caption: 'These five checks come with strict mode. Enable noUncheckedIndexedAccess separately to include undefined when reading an array element by index.',
          data: [
            { label: 'noImplicitAny', value: 1, color: '#65b2ff' },
            { label: 'strictNullChecks', value: 1, color: '#95ffa4' },
            { label: 'strictFunctionTypes', value: 1, color: '#ffb86c' },
            { label: 'strictPropertyInitialization', value: 1, color: '#b9a6ff' },
            { label: 'strictBindCallApply', value: 1, color: '#63f2f1' }
          ]
        }
      },
    ],
    exam: 'Explain what the compiler does with the types you write, name three settings the strict flag turns on, and say how to check a project without emitting files.',
    outcome: 'You can run a TypeScript project, read its compiler errors and know what the strict flag is protecting you from.'
  },
  'TypeScript · Types': {
    goal: 'Name every value you write and describe its shape precisely.',
    material: [
      {
        title: 'The primitive types',
        body: 'There are seven primitive types: string, number, boolean, bigint, symbol, null and undefined. `number` is a double-precision float, so there is no separate integer type. `null` and `undefined` are types in their own right in TypeScript, and under strictNullChecks they are not assignable to anything else.',
        code: 'let name: string = "Sabbir";\nlet age: number = 29;\nlet active: boolean = true;\nlet id: bigint = 9007199254740993n;\nlet token: symbol = Symbol("token");\nlet nothing: null = null;\nlet missing: undefined = undefined;',
        chart: {
          kind: 'bar',
          title: 'The primitive types and what they hold',
          caption: 'The type is not decoration. It decides what the compiler will let you do and what it will catch.',
          data: [
            { label: 'string', value: 1, color: '#65b2ff' },
            { label: 'number', value: 1, color: '#95ffa4' },
            { label: 'boolean', value: 1, color: '#ffb86c' },
            { label: 'bigint', value: 1, color: '#b9a6ff' },
            { label: 'symbol', value: 1, color: '#63f2f1' },
            { label: 'undefined', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Arrays, tuples and the unknown index',
        body: 'An array is written `T[]` or `Array<T>`, and both mean the same thing. A tuple is an array with a fixed length and a type for each position. Reading past the end of an array gives `T | undefined` under strictNullChecks, which is the compiler telling you the index might not exist.',
        code: 'const scores: number[] = [88, 91, 76];\nconst point: [number, number] = [10, 24];\n\nfunction first(items: string[]): string | undefined {\n  return items[0];          // string | undefined, not string\n}'
      },
      {
        title: 'Interfaces describe objects',
        body: 'An interface describes the shape an object must have. It can be extended, it can be implemented by a class, and it can be declared in a declaration file for a library that has no types of its own. An object literal that matches the interface is accepted; one with a missing property is not.',
        code: 'interface User {\n  id: number;\n  name: string;\n  email?: string;      // optional\n  readonly createdAt: Date;   // cannot be reassigned\n}\n\nconst user: User = { id: 1, name: "Sabbir", createdAt: new Date() };',
        video: {
          url: 'https://www.youtube.com/watch?v=zQnBQ4tB3ZA',
          title: 'TypeScript in 100 seconds',
          author: 'Fireship',
          caption: 'What the compiler is actually checking, in a page and a half.'
        }
      },
      {
        title: 'Type aliases are more flexible',
        body: 'A type alias can name any type, not just an object shape: a union, a tuple, a function signature, a mapped type. `interface` can be extended and augmented, `type` cannot. The convention is to use `interface` for object shapes and `type` for everything else.',
        code: 'type Id = string | number;\ntype Handler = (event: string) => void;\ntype Nullable<T> = T | null;\ntype Point = { x: number; y: number };\n\ninterface Big { id: number }\ntype Huge = Big & { tag: string };   // intersection'
      },
      {
        title: 'Unions, intersections and narrowing',
        body: 'A union is a value that is one of several types, and the compiler narrows it for you as you check. An intersection is a value that satisfies both types at once. Narrowing is the whole trick: `typeof`, `in` and the truthiness check all narrow a union down until one member is left.',
        code: 'function print(value: string | number) {\n  if (typeof value === "string") {\n    return value.toUpperCase();     // value is string here\n  }\n  return value.toFixed(2);         // value is number here\n}\n\ntype Cat = { meow(): void };\ntype Dog = { bark(): void };\nfunction speak(pet: Cat | Dog) {\n  if ("meow" in pet) pet.meow(); else pet.bark();\n}'
      },
      {
        title: 'Defensive types',
        body: '`unknown` is the safe version of `any`: it can be anything, but you have to check it before you use it, which makes it the right type for data coming from outside your code. `any` turns the type checker off for that value. A type assertion, written `as`, tells the compiler to trust you, and it is unchecked.',
        code: 'function parse(input: unknown): string {\n  if (typeof input !== "string") throw new Error("not a string");\n  return input;\n}\n\nconst value = raw as string;   // unchecked. Prefer a guard.'
      }
    ],
    exam: 'Write an interface for an object, a type alias for a union, and a function that narrows a union with typeof.',
    outcome: 'You can describe any value precisely, and let the compiler narrow it for you as the code runs.'
  },
  'TypeScript · Generics': {
    goal: 'Write a type that stays generic until the moment it is used.',
    material: [
      {
        title: 'A generic is a type parameter',
        body: 'A generic is a placeholder for a type. `function first<T>(items: T[]): T` promises to return the same type it was given, whatever that type turns out to be at the call site. Without the generic you would have to write `any[]` and lose the type, or write a separate function for every type.',
        code: 'function first<T>(items: T[]): T {\n  return items[0];\n}\n\nconst n = first([1, 2, 3]);        // number\nconst s = first(["a", "b"]);      // string'
      },
      {
        title: 'Generic functions and inference',
        body: 'The compiler infers the type argument from the arguments, so you rarely write it out. When the inference is wrong you can name it explicitly, either at the call with `first<string>(...)` or in the declaration with a default. A default type argument is also a way to make the type optional.',
        code: 'function pick<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\nconst title = pick({ id: 1, title: "Go" }, "title");   // string\n\nfunction log<T = string>(msg: T) { /* ... */ }'
      },
      {
        title: 'Constraints with extends',
        body: 'A constraint says what the type parameter must satisfy. `extends keyof T` lets a second parameter be only the keys of the first, which is what makes a safe property lookup possible. `extends string | number` restricts a parameter to a small set of types while still letting the compiler narrow it.',
        code: 'function longest<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}\n\nfunction pluck<T, K extends keyof T>(row: T, keys: K[]): Pick<T, K> {\n  return Object.fromEntries(keys.map(k => [k, row[k]])) as Pick<T, K>;\n}'
      },
      {
        title: 'Generic interfaces and type aliases',
        body: 'A generic interface describes a container whose element type is decided by the user. `Box<T>` could hold a string or a number, and the type argument tells you which at the point of use. This is the pattern behind arrays, promises and maps in the standard library.',
        code: 'interface Box<T> {\n  value: T;\n  map<U>(fn: (item: T) => U): Box<U>;\n}\n\ntype Page<T> = {\n  items: T[];\n  total: number;\n  next?: string;\n};'
      },
      {
        title: 'Generic functions with the shape of the array',
        body: 'The built-in array methods are generic, which is why `map` knows the type it returns. Writing your own generic version of `map` teaches you what the signature is doing: `U` is the output type, `T` is the input type and the callback maps one to the other.',
        code: 'function mapAll<T, U>(items: T[], fn: (item: T, index: number) => U): U[] {\n  const out: U[] = [];\n  items.forEach((item, i) => out.push(fn(item, i)));\n  return out;\n}\n\nconst lengths = mapAll(["a", "bb"], s => s.length);   // number[]'
      },
      {
        title: 'When to stop being generic',
        body: 'Generics are for code that behaves the same way for many types. If your function takes one specific type and never varies, write that type. If you find yourself writing a generic with four type parameters and a conditional type in the signature, a plain `unknown` with a guard will usually be clearer.',
        code: '// generic: many types, one behaviour\nfunction pluck<T, K extends keyof T>(row: T, keys: K[]) { /* ... */ }\n\n// not generic: one type, no variation\nfunction formatUser(user: User): string { /* ... */ }\n\n// not generic: unknown types, checked by hand\nfunction handle(raw: unknown) { /* ... */ }',
        chart: {
          kind: 'meters',
          title: 'How far to take a generic',
          caption: 'A generic earns its place when two or more types really do share the code. One type does not need the machinery.',
          data: [
            { label: 'One type — no generic', value: 100, max: 100, color: '#95ffa4' },
            { label: 'Two types — a generic', value: 60, max: 100, color: '#65b2ff' },
            { label: 'Many types — a generic', value: 30, max: 100, color: '#ffb86c' }
          ]
        }
      },
    ],
    exam: 'Write a generic function with a constraint, say what the constraint buys you, and explain when a generic is the wrong answer.',
    outcome: 'You can write a reusable container or helper once and keep the type information all the way through.'
  },
  'TypeScript · Classes': {
    goal: 'Write classes with types, access rules and inheritance that the compiler checks.',
    material: [
      {
        title: 'A class is a type and a runtime value',
        body: 'In TypeScript a class declaration creates both: a type that describes the instances, and a value that is the constructor. That is why you can write `new User()` and also use `User` as a type annotation. The type and the value live in different namespaces and can have the same name.',
        code: 'class User {\n  constructor(public id: number, public name: string) {}\n}\n\nconst u = new User(1, "Sabbir");   // the value\nfunction show(user: User): void { /* the type */ }'
      },
      {
        title: 'Parameter properties',
        body: 'A parameter with an access modifier becomes a property as well, and the assignment happens for you. It is the shortest way to write a constructor, but it hides the assignment, so when a property needs a default or a transformation you write it out in the body instead.',
        code: 'class Point {\n  constructor(public x: number, public y: number = 0) {}\n}\n\n// the same, written out:\nclass Point2 {\n  x: number;\n  y: number;\n  constructor(x: number, y = 0) {\n    this.x = x;\n    this.y = y;\n  }\n}'
      },
      {
        title: 'Access modifiers',
        body: '`private` means only the class itself may touch it, `protected` also allows subclasses, and `public` is the default. TypeScript enforces these at compile time and, with `private` on a field, it also emits a real `#private` field so the rule holds at runtime. `readonly` stops a property being reassigned after construction.',
        code: 'class Account {\n  private balance = 0;\n  protected readonly id: string;\n  public owner: string;\n\n  constructor(id: string, owner: string) {\n    this.id = id;\n    this.owner = owner;\n  }\n\n  deposit(amount: number): void {\n    if (amount <= 0) throw new Error("amount must be positive");\n    this.balance += amount;\n  }\n}'
      },
      {
        title: 'Fields, constructors and the strictness of initialization',
        body: 'Under `strictPropertyInitialization`, a property has to be given a value by the time the constructor finishes, or it has to be marked optional. The compiler will not let a class be built in a half-finished state, which is where a whole family of runtime bugs comes from.',
        code: 'class Session {\n  token: string;          // error: not definitely assigned\n  userId?: number;       // optional, so it is fine\n\n  constructor(token: string) {\n    this.token = token;\n  }\n}\n\n// or use the definite assignment assertion when a framework assigns it:\nclass Row { userId!: number; }'
      },
      {
        title: 'Methods, interfaces and implements',
        body: 'A method on a class has a type like anything else, and the class can promise to satisfy an interface with `implements`. The `implements` keyword checks the shape at compile time and emits nothing at runtime, which makes it a contract without a cost.',
        code: 'interface Serializable {\n  serialize(): string;\n}\n\nclass Document implements Serializable {\n  constructor(private title: string) {}\n  serialize(): string { return JSON.stringify({ title: this.title }); }\n}'
      },
      {
        title: 'Inheritance and composition',
        body: 'A subclass extends a class with `extends` and calls the parent constructor with `super`. Inheritance is right when the subclass really is a kind of the parent. When it is only using the parent, composition is better: hold the other object as a field instead of extending it.',
        code: 'class Employee extends Person {\n  constructor(name: string, public role: string) {\n    super(name);\n  }\n\n  greet(): string { return `Hi, I am ${this.name}, a ${this.role}`; }\n}\n\nclass Person {\n  constructor(public name: string) {}\n}'
      }
    ],
    exam: 'Write a class with a private field, a readonly field and a constructor that uses parameter properties, and say what `implements` checks.',
    outcome: 'You can model a domain object with types that keep it from being built in a broken state.'
  },
  'TypeScript · Functions': {
    goal: 'Type the parameters, the return and the optional parts of a function.',
    material: [
      {
        title: 'Every parameter needs a type or an inference',
        body: 'A parameter with no type and no inferable source becomes an implicit any, which strict mode rejects. Annotate the parameters that the caller controls and let the return type be inferred when it is obvious. When the return is not obvious, say it, because the return type is the part other code depends on.',
        code: 'function greet(name: string): string {\n  return `Hello ${name}`;\n}\n\nfunction double(n: number): number { return n * 2; }\n\n// error under noImplicitAny:\nfunction broken(x) { return x; }'
      },
      {
        title: 'Optional parameters and defaults',
        body: 'A parameter with a `?` may be left out, and it becomes `T | undefined` inside the function. A parameter with a default is also optional at the call, but the type inside the function is `T`, because the default has already filled it in. Optional parameters must come last.',
        code: 'function connect(host: string, port: number = 5432, ssl?: boolean): string {\n  return `${host}:${port}${ssl ? " (ssl)" : ""}`;\n}\n\nconnect("db.local");              // port is 5432\nconnect("db.local", 3306, true);'
      },
      {
        title: 'Rest parameters and the tuple it produces',
        body: 'A rest parameter collects the remaining arguments into an array. Its type is an array, but the elements keep the type you gave. Destructuring in the parameter list lets you pull named values out and still collect the rest.',
        code: 'function sum(...values: number[]): number {\n  return values.reduce((total, n) => total + n, 0);\n}\n\nsum(1, 2, 3);   // 6\n\nfunction log(level: string, ...messages: string[]) {\n  messages.forEach(m => console.log(`[${level}] ${m}`));\n}'
      },
      {
        title: 'Union parameters and how to use them',
        body: 'A parameter that accepts several types is a union, and inside the function the compiler treats it as that union, so you have to narrow it before you can use it. A union of function types is a good way to model "one of these callbacks", and narrowing picks the right one.',
        code: 'function format(value: string | number): string {\n  return typeof value === "string" ? value.trim() : value.toFixed(2);\n}\n\ntype Success = (data: string) => void;\ntype Failure = (error: Error) => void;\n\nfunction done(onOk: Success | Failure) {\n  if (onOk.length === 1) onOk("saved");\n  else onOk(new Error("nope"));\n}'
      },
      {
        title: 'Function types and callbacks',
        body: 'A function type is written with parentheses around the parameters. Naming the parameters in the type is optional but good practice, because it gives the arguments names in the editor. A callback type is a function type used as a parameter.',
        code: 'type Compare = (a: number, b: number) => number;\n\nconst byScore: Compare = (a, b) => b - a;\n\nfunction retry(times: number, work: (attempt: number) => void) {\n  for (let i = 1; i <= times; i++) work(i);\n}'
      },
      {
        title: 'Overloads and the async return',
        body: 'When a function can return different shapes depending on the input, you declare overload signatures and then the implementation. The implementation signature is not visible to callers. An async function returns a `Promise`, so its return type is `Promise<T>` and awaiting it gives `T`.',
        code: 'function parse(value: string): string[];\nfunction parse(value: string, sep: string): string[];\nfunction parse(value: string, sep = ","): string[] {\n  return value.split(sep);\n}\n\nasync function load(url: string): Promise<string> {\n  const res = await fetch(url);\n  return res.text();\n}'
      }
    ],
    exam: 'Write a function with an optional parameter, a rest parameter and a union parameter, and say how you narrow the union inside it.',
    outcome: 'You can give any function a precise signature, so callers are guided and mistakes are caught at the call site.'
  },
  'TypeScript · Modules': {
    goal: 'Split a program into files and keep the imports and exports typed.',
    material: [
      {
        title: 'Export and import',
        body: 'A named export puts a name in the module, and a default export puts one value under the name `default`. Named exports are the better default: the import says where the thing comes from, renaming is easy and a file can have as many as it needs. `import type` brings in a type without a runtime import at all.',
        code: '// user.ts\nexport interface User { id: number; name: string }\nexport const admin: User = { id: 1, name: "Sabbir" };\nexport default class UserService {}\n\n// app.ts\nimport UserService, { admin, type User } from "./user";'
      },
      {
        title: 'Re-exporting, which is how a library is shaped',
        body: 'An `export ... from` line forwards a name from one module to another without importing it into the current file first. A barrel file gathers the public API of a folder into one place, so the rest of the codebase imports from one file rather than from every file in the folder.',
        code: '// index.ts (the barrel)\nexport { UserService } from "./user-service";\nexport { admin, type User } from "./user";\nexport * from "./errors";\n\n// app.ts\nimport { UserService, type User } from "./models";'
      },
      {
        title: 'CommonJS and the interoperability gap',
        body: 'Node used CommonJS, where `require` returns the module and `module.exports` sets it. ES modules use `import` and `export`, and they are statically analysed, so the shape of a module is known before it runs. TypeScript compiles to either, and `esModuleInterop` makes the default import of a CommonJS module work the way you expect.',
        code: '// tsconfig.json\n{ "compilerOptions": { "module": "commonjs", "esModuleInterop": true } }\n\nimport express from "express";        // works with interop on\nconst fs = require("fs");          // still fine'
      },
      {
        title: 'The resolution modes',
        body: 'When you write `./user`, the compiler has to find the file. The `bundler` mode follows the rules a bundler like Vite uses, `node16` follows Node\'s own rules, and `nodenext` is the modern version of that. With `node16` and `nodenext` the `type` field in package.json decides whether a file is an ES module or CommonJS.',
        code: '{ "compilerOptions": { "module": "nodenext", "moduleResolution": "nodenext" } }\n\n// package.json decides the flavour:\n{ "type": "module" }',
        chart: {
          kind: 'bar',
          title: 'The resolution modes of an import',
          caption: 'The mode decides how the compiler finds a file and which files it will look at.',
          data: [
            { label: 'node', value: 1, color: '#65b2ff' },
            { label: 'node16', value: 1, color: '#95ffa4' },
            { label: 'nodenext', value: 1, color: '#ffb86c' },
            { label: 'bundler', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Declaration files for code you do not own',
        body: 'A `.d.ts` file describes a module that has no types of its own. You write the shapes of the things you import, and the compiler then checks your use of them. This is how the types for a plain JavaScript library are written, and it is also how a project publishes its own public types.',
        code: '// legacy-lib.d.ts\ndeclare module "legacy-lib" {\n  export function send(payload: string): boolean;\n  export const timeout: number;\n}'
      },
      {
        title: 'The barrel file and the cycle',
        body: 'A barrel is convenient but it hides where a thing really comes from, and a circular import between two files produces values that are undefined at the moment they are used. Import from the specific file when the code is shared widely, and keep the dependency direction one way.',
        code: '// risky: a.js imports b.js and b.js imports a.js\nexport const a = () => b();   // b may be undefined at call time\n\n// safer: import the concrete module, not the barrel'
      }
    ],
    exam: 'Name three export forms and say when you would use each, and explain what a declaration file is for.',
    outcome: 'You can split a program across files and keep the boundaries between them typed and checked.'
  },
  'TypeScript · Async': {
    goal: 'Type promises, async functions and the callbacks that run beside them.',
    material: [
      {
        title: 'A promise is a value that will arrive',
        body: 'A `Promise<T>` is a placeholder for a `T` that has not arrived yet. `Promise.resolve` gives one that already has a value, and `Promise.reject` one that has failed. The type argument is what the promise will settle with, and it is what `await` gives back.',
        code: 'const ready: Promise<string> = Promise.resolve("ready");\nconst broken: Promise<never> = Promise.reject(new Error("boom"));\n\nconst value: string = await ready;   // string',
        chart: {
          kind: 'bar',
          title: 'The three states of a promise',
          caption: 'A promise is in exactly one of these three states, and it moves from the first to one of the other two and never back.',
          data: [
            { label: 'Pending', value: 1, color: '#ffb86c' },
            { label: 'Fulfilled', value: 1, color: '#95ffa4' },
            { label: 'Rejected', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Async functions',
        body: 'An `async` function always returns a promise, whatever it returns inside. Its declared return type is therefore `Promise<T>`, and inside it `await` unwraps the value. An `async` function that throws returns a rejected promise rather than throwing synchronously, which is why a try and catch around an await catches it.',
        code: 'async function fetchUser(id: number): Promise<User> {\n  const res = await fetch(`./api/users/${id}`);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json() as Promise<User>;\n}'
      },
      {
        title: 'Promises that settle together',
        body: '`Promise.all` waits for every promise and gives an array of the values, in order. It rejects as soon as one of them rejects. `Promise.allSettled` waits for all of them and gives an array of results, each one either fulfilled or rejected, so nothing is lost. `Promise.race` settles with the first one to settle.',
        code: 'const [user, posts] = await Promise.all([\n  fetchUser(1),\n  fetchPosts(1)\n]);\n\nconst results = await Promise.allSettled([a, b]);\nresults.forEach(r => console.log(r.status, r.value ?? r.reason));'
      },
      {
        title: 'The catch is not optional',
        body: 'A promise chain without a catch ends in an unhandled rejection, which in Node crashes the process by default. Always end with a catch that either recovers or rethrows with context. The `finally` block runs whatever happened and is where cleanup belongs.',
        code: 'fetchUser(1)\n  .then(user => render(user))\n  .catch(err => { console.error("load failed", err); })\n  .finally(() => hideSpinner());'
      },
      {
        title: 'Typing a promise chain',
        body: 'The type of a chain is inferred from the promise it starts on, but it is worth saying so when a helper returns a promise of something specific. A generic helper that returns `Promise<T>` keeps the type from end to end instead of degrading to `any` at the first `.then`.',
        code: 'async function json<T>(res: Response): Promise<T> {\n  return res.json() as Promise<T>;\n}\n\nconst user = await json<User>(await fetch("./api/users/1"));'
      },
      {
        title: 'Callbacks, events and the callback interface',
        body: 'Not everything is a promise. A callback is a function you hand to another piece of code to call later, and its type says what it will be called with and what it may return. The error-first callback is the Node convention: the first argument is an error or null, the second is the value.',
        code: 'type ReadCallback = (err: Error | null, data?: Buffer) => void;\n\nfs.readFile("config.json", (err, data) => {\n  if (err) throw err;\n  console.log(data?.toString());\n});'
      }
    ],
    exam: 'Write an async function that returns a typed promise, say the difference between Promise.all and Promise.allSettled, and explain why a chain needs a catch.',
    outcome: 'You can write async code where the type of the awaited value is known at every step and nothing fails silently.'
  }
};
