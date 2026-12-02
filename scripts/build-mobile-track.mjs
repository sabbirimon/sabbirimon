/**
 * The mobile track.
 *
 * The exercises follow the w3schools mobile topic list: Swift first,
 * then SwiftUI, then Kotlin and Android, then Flutter and Dart, and
 * finally React Native. The order matters — each chapter assumes the
 * one before it, the way the platform docs are written.
 */

import fs from 'node:fs';
import { exercise, writeTrack } from './language-track-lib.mjs';

const SWIFT = 'swift';
const KOTLIN = 'kotlin';
const DART = 'dart';

const S = 'Mobile · Swift basics';
const U = 'Mobile · SwiftUI';
const A = 'Mobile · Android';
const F = 'Mobile · Flutter';
const N = 'Mobile · React Native';
const RN = 'react';

const exercises = [
  /* -- Swift basics ------------------------------------------------- */
  exercise({
    id: 'mobile-01-swift-let-binding',
    solution: "let greeting: String = \"Hello, Swift\"\nvar count: Int = 0", title: 'Hold a value with a constant binding', chapter: S, language: SWIFT, xp: 15,
    brief: 'Swift uses `let` for a value that never changes and `var` for one that does. Declare a `let` named `greeting` holding the string "Hello, Swift" and a `var` named `count` holding 0.',
    words: ['let', 'var', 'greeting', 'count'],
    shapes: ['let\\s+greeting\\s*:\\s*String', 'var\\s+count\\s*:\\s*Int']
  }),
  exercise({
    id: 'mobile-02-swift-string-interpolation',
    solution: "let who: String = \"Sara\"\nlet message: String = \"Hello, \\(who)\"", title: 'Put a value inside a string', chapter: S, language: SWIFT, xp: 20,
    brief: 'Swift builds a string from other values with interpolation, writing the value inside backslash and parentheses. Declare a `let` named `message` holding "Hello, Sara" where Sara comes from a `let` named `who`.',
    words: ['let', 'who', 'message'],
    shapes: ['let\\s+who\\s*:\\s*String', 'let\\s+message\\s*:\\s*String\\s*=\\s*"[^"]*\\(\\s*who\\s*\\)']
  }),
  exercise({
    id: 'mobile-03-swift-array',
    solution: "var fruits: [String] = [\"apple\", \"pear\", \"plum\"]\nfruits.append(\"fig\")", title: 'Collect values in an ordered list', chapter: S, language: SWIFT, xp: 20,
    brief: 'An array holds values in order. Declare a `var` named `fruits` of type `[String]` holding "apple", "pear" and "plum", then append "fig" to it with the `append` method.',
    words: ['var', 'fruits', 'append'],
    shapes: ['var\\s+fruits\\s*:\\s*\\[\\s*String\\s*\\]', '\\.append\\s*\\(']
  }),
  exercise({
    id: 'mobile-04-swift-dictionary',
    solution: "let ages: [String: Int] = [\"Sara\": 21, \"Tom\": 19]", title: 'Look values up by key', chapter: S, language: SWIFT, xp: 20,
    brief: 'A dictionary holds pairs of a key and a value. Declare a `let` named `ages` of type `[String: Int]` with the key "Sara" set to 21 and the key "Tom" set to 19.',
    words: ['let', 'ages', 'String', 'Int'],
    shapes: ['let\\s+ages\\s*:\\s*\\[\\s*String\\s*:\\s*Int\\s*\\]', '"Sara"\\s*:\\s*21']
  }),
  exercise({
    id: 'mobile-05-swift-for-in-loop',
    solution: "let names = [\"Sara\", \"Tom\"]\nfor name in names {\n    print(name)\n}", title: 'Walk through the items', chapter: S, language: SWIFT, xp: 20,
    brief: 'A `for-in` loop walks through the items of a sequence. Write a `for` loop over an array named `names` that prints each name inside the loop body.',
    words: ['for', 'in', 'names'],
    shapes: ['for\\s+\\w+\\s+in\\s+names', 'print\\s*\\(']
  }),
  exercise({
    id: 'mobile-06-swift-conditionals',
    solution: "let score: Int = 62\nlet day: String = \"Monday\"\nif score >= 50 { print(\"Pass\") }\nswitch day {\ncase \"Monday\": print(\"Start of week\")\ndefault: print(\"Another day\")\n}", title: 'Branch on a condition', chapter: S, language: SWIFT, xp: 25,
    brief: 'An `if` statement runs its block only when the condition holds, and a `switch` compares one value against several `case` values. Write an `if` that checks whether an `Int` named `score` is at least 50 and prints "Pass" when it does, and a `switch` on a `String` named `day` with a `case "Monday"` and a `default` case.',
    words: ['if', 'score', 'Pass', 'switch', 'case', 'default', 'day'],
    shapes: ['if\\s+score\\s*>=\\s*50', 'switch\\s+day\\s*\\{', 'case\\s+"Monday"']
  }),
  exercise({
    id: 'mobile-07-swift-class-initializer',
    solution: "class Car {\n    var brand: String\n    init(brand: String) { self.brand = brand }\n}", title: 'Build a type and set it up', chapter: S, language: SWIFT, xp: 25,
    brief: 'A Swift `class` holds values and an `init` puts the first ones in place. Write a `class` called `Car` with a `var` named `brand` of type `String` and an `init` that takes a `String` named `brand` and assigns it to the property.',
    words: ['class', 'Car', 'init', 'brand', 'String', 'var'],
    shapes: ['class\\s+Car\\s*\\{', 'init\\s*\\(\\s*brand\\s*:\\s*String', 'self\\.brand\\s*=']
  }),
  exercise({
    id: 'mobile-08-swift-function-return',
    solution: "func greet(who: String) -> String {\n    return \"Hello, \" + who\n}", title: 'Write a function that gives a value back', chapter: S, language: SWIFT, xp: 20,
    brief: 'A Swift function names its parameter types and its return type. Write a `func` called `greet` that takes a `String` named `who` and returns a `String` saying "Hello, " followed by the name.',
    words: ['func', 'greet', 'who', 'String', 'return'],
    shapes: ['func\\s+greet\\s*\\(\\s*who\\s*:\\s*String\\s*\\)\\s*->\\s*String', 'return\\s+"']
  }),
  exercise({
    id: 'mobile-09-swift-optionals',
    solution: "func describe(nickname: String?) -> String {\n    guard let nickname = nickname else { return \"Unknown\" }\n    return nickname\n}", title: 'Handle a value that may be missing', chapter: S, language: SWIFT, xp: 25,
    brief: 'An optional type ends with a question mark and may hold no value at all. Write a `func` called `describe` that takes a `String?` named `nickname` and uses a `guard` to leave the function early when the value is nil.',
    words: ['func', 'describe', 'nickname', 'String', 'guard'],
    shapes: ['func\\s+describe\\s*\\(\\s*nickname\\s*:\\s*String\\?\\s*\\)', 'guard\\s+let\\s+\\w+\\s*=\\s*nickname']
  }),
  exercise({
    id: 'mobile-10-swift-struct-and-enum',
    solution: "struct Point { var x: Int }\nenum Direction { case north, south, east }", title: 'Group values into a type', chapter: S, language: SWIFT, xp: 25,
    brief: 'A `struct` groups values into one type and an `enum` lists the cases that type allows. Write a `struct` called `Point` with a `var` named `x` of type `Int`, and an `enum` called `Direction` with the cases `north`, `south` and `east`.',
    words: ['struct', 'Point', 'var', 'x', 'Int', 'enum', 'Direction', 'north', 'south', 'east'],
    shapes: ['struct\\s+Point\\s*\\{', 'enum\\s+Direction\\s*\\{', 'case\\s+north']
  }),

  /* -- SwiftUI ------------------------------------------------------ */
  exercise({
    id: 'mobile-11-swiftui-view-struct',
    solution: "import SwiftUI\nstruct HomeScreen: View {\n    var body: some View { Text(\"Home\") }\n}", title: 'Make the first screen', chapter: U, language: SWIFT, xp: 20,
    brief: 'A SwiftUI screen is a `struct` that conforms to `View` and gives a `body`. Write a `struct` called `HomeScreen` that conforms to `View`, has a `var body: some View`, and returns a `Text` reading "Home".',
    words: ['import', 'SwiftUI', 'struct', 'HomeScreen', 'View', 'body', 'Text'],
    shapes: ['import\\s+SwiftUI', 'struct\\s+HomeScreen\\s*:\\s*View', 'var\\s+body\\s*:\\s*some\\s+View']
  }),
  exercise({
    id: 'mobile-12-swiftui-text-and-button',
    solution: "import SwiftUI\nstruct HomeScreen: View {\n    @State private var enabled = false\n    func toggle() { enabled.toggle() }\n    var body: some View {\n        VStack {\n            Text(enabled ? \"On\" : \"Off\")\n            Button(\"Toggle\") { toggle() }\n        }\n    }\n}", title: 'Show a label and a tappable control', chapter: U, language: SWIFT, xp: 20,
    brief: 'SwiftUI draws a line of text with `Text` and a tappable control with `Button`. Write a `struct` called `HomeScreen` conforming to `View` whose `body` returns a `VStack` holding a `Text` and a `Button` whose action calls `toggle`.',
    words: ['Text', 'Button', 'body', 'VStack'],
    shapes: ['Button\\s*\\(', 'Text\\s*\\(', 'action\\s*:|Button\\s*\\([^)]*\\)\\s*\\{']
  }),
  exercise({
    id: 'mobile-13-swiftui-state',
    solution: "import SwiftUI\nstruct CounterScreen: View {\n    @State private var count: Int = 0\n    var body: some View { Button(\"Count: \\(count)\") { count += 1 } }\n}", title: 'Keep a value that can change', chapter: U, language: SWIFT, xp: 25,
    brief: 'A value the user can change is held in `@State` inside the view that owns it. Write a `struct` called `CounterScreen` conforming to `View` with a `@State` named `count` of type `Int` and a `Button` whose action changes it.',
    words: ['State', 'count', 'Button', 'body'],
    shapes: ['@State\\s+(?:private\\s+)?var\\s+count\\s*:\\s*Int', 'struct\\s+CounterScreen\\s*:\\s*View']
  }),
  exercise({
    id: 'mobile-14-swiftui-binding',
    solution: "import SwiftUI\nstruct NameField: View {\n    @Binding var name: String\n    var body: some View { TextField(\"Name\", text: $name) }\n}", title: 'Hand a value down to a child', chapter: U, language: SWIFT, xp: 25,
    brief: 'A `@Binding` gives a child view a way to change the value its parent owns. Write a `struct` called `NameField` conforming to `View` with a `@Binding` named `name` of type `String` and a `TextField` bound to it.',
    words: ['Binding', 'name', 'TextField'],
    shapes: ['@Binding\\s+var\\s+name\\s*:\\s*String', '\\$name']
  }),
  exercise({
    id: 'mobile-15-swiftui-list-foreach',
    solution: "import SwiftUI\nstruct ItemsScreen: View {\n    let items: [String]\n    var body: some View {\n        List { ForEach(items.indices, id: \\.self) { i in Text(items[i]) } }\n    }\n}", title: 'Show repeating rows', chapter: U, language: SWIFT, xp: 25,
    brief: 'SwiftUI draws repeating rows with a `List` and a `ForEach`. Write a `struct` called `ItemsScreen` conforming to `View` with a `let` named `items` of type `[String]` whose `body` holds a `List` with a `ForEach` over `items`.',
    words: ['List', 'ForEach', 'items', 'body'],
    shapes: ['List\\s*\\{', 'ForEach\\s*\\(\\s*items']
  }),
  exercise({
    id: 'mobile-16-swiftui-navigationstack',
    solution: "import SwiftUI\nstruct DetailScreen: View { var body: some View { Text(\"Details\") } }\nstruct RootScreen: View {\n    var body: some View {\n        NavigationStack {\n            VStack {\n                Text(\"Home\")\n                NavigationLink(\"Details\") { DetailScreen() }\n            }\n        }\n    }\n}", title: 'Move between screens', chapter: U, language: SWIFT, xp: 25,
    brief: 'A `NavigationStack` holds the screens a user moves between. Write a `struct` called `RootScreen` conforming to `View` whose `body` returns a `NavigationStack` with a `Text` and a `NavigationLink` to `DetailScreen`.',
    words: ['NavigationStack', 'NavigationLink', 'DetailScreen', 'body'],
    shapes: ['NavigationStack\\s*\\{', 'NavigationLink\\s*\\(']
  }),

  /* -- Kotlin and Android ------------------------------------------- */
  exercise({
    id: 'mobile-17-kotlin-val-var',
    solution: "val greeting: String = \"Hello, Kotlin\"\nvar count: Int = 0", title: 'Hold a value in Kotlin', chapter: A, language: KOTLIN, xp: 15,
    brief: 'Kotlin has `val` for a value that does not change and `var` for one that does. Declare a `val` named `greeting` holding the string "Hello, Kotlin" and a `var` named `count` holding 0.',
    words: ['val', 'var', 'greeting', 'count'],
    shapes: ['val\\s+greeting\\s*(?::\\s*String\\s*)?=', 'var\\s+count\\s*(?::\\s*Int\\s*)?=']
  }),
  exercise({
    id: 'mobile-18-kotlin-string-template',
    solution: "val who = \"Sara\"\nval message = \"Hello, $who\"", title: 'Put a value inside a string', chapter: A, language: KOTLIN, xp: 20,
    brief: 'A Kotlin string template writes a value inside the string with a dollar sign. Declare a `val` named `who` holding "Sara" and a `val` named `message` holding "Hello, " followed by `who`.',
    words: ['val', 'who', 'message'],
    shapes: ['val\\s+who\\s*(?::\\s*String\\s*)?=', '\\$who']
  }),
  exercise({
    id: 'mobile-19-kotlin-function',
    solution: "fun add(a: Int, b: Int): Int { return a + b }", title: 'Write a Kotlin function', chapter: A, language: KOTLIN, xp: 20,
    brief: 'A Kotlin function names its parameter types and its return type after the parentheses. Write a `fun` called `add` that takes two `Int` values and returns their sum as an `Int`.',
    words: ['fun', 'add', 'Int', 'return'],
    shapes: ['fun\\s+add\\s*\\(\\s*\\w+\\s*:\\s*Int\\s*,\\s*\\w+\\s*:\\s*Int\\s*\\)\\s*:\\s*Int', 'return\\s+\\w+\\s*\\+\\s*\\w+']
  }),
  exercise({
    id: 'mobile-20-kotlin-default-arguments',
    solution: "fun greet(who: String, greeting: String = \"Hello\"): String {\n    return \"$greeting, $who\"\n}", title: 'Give a parameter a default', chapter: A, language: KOTLIN, xp: 20,
    brief: 'A Kotlin parameter can carry a default value, so the caller may leave it out. Write a `fun` called `greet` that takes a `String` named `who` and a `String` named `greeting` whose default is "Hello" and returns them joined.',
    words: ['fun', 'greet', 'who', 'greeting', 'String'],
    shapes: ['fun\\s+greet\\s*\\(', 'greeting\\s*:\\s*String\\s*=\\s*"Hello"']
  }),
  exercise({
    id: 'mobile-21-kotlin-collections',
    solution: "fun lengths(words: List<String>): List<Int> { return words.map { it.length } }", title: 'Work with a list of values', chapter: A, language: KOTLIN, xp: 20,
    brief: 'Kotlin makes lists with `listOf` and transforms them with `map`. Write a `fun` called `lengths` that takes a `List<String>` named `words` and returns the `List<Int>` of each word length.',
    words: ['fun', 'lengths', 'map', 'words'],
    shapes: ['fun\\s+lengths\\s*\\(', '\\.map\\s*\\{', '\\.length\\s*\\}']
  }),
  exercise({
    id: 'mobile-22-kotlin-class-constructor',
    solution: "class Car constructor(val brand: String)", title: 'Give a type its own setup step', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin class takes its values through a `constructor`. Write a `class` called `Car` with a `constructor` that takes a `String` named `brand` and holds it in a property named `brand`.',
    words: ['class', 'Car', 'brand', 'String'],
    shapes: ['class\\s+Car\\s*(?:constructor\\s*)?\\(', '(var|val)\\s+brand\\s*:\\s*String']
  }),
  exercise({
    id: 'mobile-23-kotlin-data-class',
    solution: "data class User(val name: String, val age: Int)", title: 'Compare whole objects easily', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin `data class` is written for holding values, and the compiler writes the comparison and copy methods for it. Write a `data class` called `User` with a `val` named `name` of type `String` and a `val` named `age` of type `Int`.',
    words: ['data', 'class', 'User', 'name', 'age', 'val'],
    shapes: ['data\\s+class\\s+User\\s*\\(', 'val\\s+name\\s*:\\s*String', 'val\\s+age\\s*:\\s*Int']
  }),
  exercise({
    id: 'mobile-24-kotlin-object',
    solution: "object Config { val apiUrl = \"https://example.com/api\" }\nclass Counter { companion object { var total: Int = 0 } }", title: 'Hold one shared instance', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin `object` is made once and shared everywhere, and a `companion object` inside a class holds members that belong to the class itself. Write an `object` called `Config` with a `val` named `apiUrl` holding the string "https://example.com/api", and a `class` called `Counter` with a `companion object` holding a `var` named `total` of type `Int`.',
    words: ['object', 'Config', 'apiUrl', 'val', 'class', 'Counter', 'companion', 'total', 'var'],
    shapes: ['object\\s+Config\\s*\\{', 'companion\\s+object', 'var\\s+total\\s*:\\s*Int']
  }),
  exercise({
    id: 'mobile-25-kotlin-nullable-type',
    solution: "fun describe(nickname: String?): String { return if (nickname == null) \"Unknown\" else nickname }", title: 'Say what may hold no value', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin type that may hold no value ends with a question mark. Write a `fun` called `describe` that takes a `String?` named `nickname` and returns a `String` saying "Unknown" when it is null.',
    words: ['fun', 'describe', 'nickname', 'String', 'null'],
    shapes: ['fun\\s+describe\\s*\\(', 'nickname\\s*:\\s*String\\?', '==\\s*null']
  }),
  exercise({
    id: 'mobile-26-kotlin-when-expression',
    solution: "fun label(score: Int): String {\n    return when {\n        score >= 80 -> \"High\"\n        else -> \"Normal\"\n    }\n}", title: 'Choose a value from several branches', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin `when` expression picks one of several branches and gives back the value of the branch it took. Write a `fun` called `label` that takes an `Int` named `score` and uses a `when` expression to return "High" for 80 and above.',
    words: ['fun', 'label', 'when', 'score', 'High'],
    shapes: ['fun\\s+label\\s*\\(', 'when\\s*[({]', 'score\\s*>=\\s*80']
  }),
  exercise({
    id: 'mobile-27-kotlin-for-loop',
    solution: "fun main() {\n    var sum: Int = 0\n    for (number in 1..5) { println(number); sum += number }\n}", title: 'Count through a range', chapter: A, language: KOTLIN, xp: 20,
    brief: 'A Kotlin `for` loop counts through a range. Write a `for` loop over `1..5` that prints each number, and add the numbers up into a `var` named `sum` of type `Int`.',
    words: ['for', 'sum', 'Int'],
    shapes: ['for\\s*\\(\\s*\\w+\\s+in\\s+1\\.\\.5', 'var\\s+sum\\s*:\\s*Int']
  }),
  exercise({
    id: 'mobile-28-kotlin-when-type-check',
    solution: "fun describe(input: Any): String = when (input) {\n    is Int -> \"Number\"\n    is String -> \"Text\"\n    else -> \"Other\"\n}", title: 'Check the type inside a branch', chapter: A, language: KOTLIN, xp: 25,
    brief: 'A Kotlin `when` branch can test the type of a value with `is`. Write a `fun` called `describe` that takes a value named `input` of type `Any` and uses a `when` branch with an `is Int` test returning "Number" and an `is String` test returning "Text".',
    words: ['fun', 'describe', 'when', 'is', 'input', 'Any', 'Number'],
    shapes: ['fun\\s+describe\\s*\\(', 'is\\s+Int', 'is\\s+String']
  }),


  /* -- Flutter and Dart --------------------------------------------- */
  exercise({
    id: 'mobile-29-flutter-stateless-widget',
    solution: "import 'package:flutter/material.dart';\nclass HomePage extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) => Scaffold(body: Text('Welcome'));\n}", title: 'Make the first screen', chapter: F, language: DART, xp: 20,
    brief: 'A Flutter screen is a `class` that extends `StatelessWidget` and builds its widgets. Write a `class` called `HomePage` extending `StatelessWidget` with a `Widget build(BuildContext context)` method returning a `Scaffold`.',
    words: ['import', 'flutter', 'material', 'class', 'HomePage', 'StatelessWidget', 'build', 'BuildContext', 'Scaffold'],
    shapes: ['import\\s+[\'"]package:flutter/material\\.dart[\'"]', 'class\\s+HomePage\\s+extends\\s+StatelessWidget', 'Widget\\s+build\\s*\\(\\s*BuildContext\\s+\\w+\\s*\\)']
  }),
  exercise({
    id: 'mobile-30-flutter-appbar-and-text',
    solution: "import 'package:flutter/material.dart';\nclass HomePage extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) => Scaffold(\n    appBar: AppBar(title: Text('Home')),\n    body: Text('Welcome'),\n  );\n}", title: 'Give the screen a bar and some words', chapter: F, language: DART, xp: 20,
    brief: 'A `Scaffold` holds an `AppBar` and the body of the screen. Write a `class` called `HomePage` extending `StatelessWidget` whose `build` method returns a `Scaffold` with an `AppBar` titled "Home" and a body holding a `Text`.',
    words: ['class', 'HomePage', 'StatelessWidget', 'build', 'Scaffold', 'AppBar', 'Text'],
    shapes: ['AppBar\\s*\\(', 'Text\\s*\\(', 'class\\s+HomePage\\s+extends\\s+StatelessWidget']
  }),
  exercise({
    id: 'mobile-31-flutter-column-layout',
    solution: "import 'package:flutter/material.dart';\nclass HomePage extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) => Scaffold(body: Column(children: [\n    Text('Lessons'), Container(padding: EdgeInsets.all(8), color: Colors.amber, child: Text('Start')),\n  ]));\n}", title: 'Stack widgets one under the other', chapter: F, language: DART, xp: 20,
    brief: 'A `Column` places its children one under the other, and a `Container` wraps a child with padding and colour. Write a `class` called `HomePage` extending `StatelessWidget` whose `build` method returns a `Scaffold` whose body holds a `Column` with a `Text` and a `Container`.',
    words: ['class', 'HomePage', 'StatelessWidget', 'build', 'Scaffold', 'Column', 'Text', 'Container'],
    shapes: ['Column\\s*\\(', 'Container\\s*\\(']
  }),
  exercise({
    id: 'mobile-32-flutter-stateful-widget',
    solution: "import 'package:flutter/material.dart';\nclass CounterPage extends StatefulWidget {\n  @override\n  State<CounterPage> createState() => _CounterState();\n}\nclass _CounterState extends State<CounterPage> {\n  int count = 0;\n  @override\n  Widget build(BuildContext context) => Text('$count');\n}", title: 'Keep a value that can change', chapter: F, language: DART, xp: 25,
    brief: 'A widget that changes over time extends `StatefulWidget` and keeps its state in a `State` class. Write a `class` called `CounterPage` extending `StatefulWidget` with a `State` class and a `count` field of type `int`.',
    words: ['class', 'CounterPage', 'StatefulWidget', 'State', 'count', 'int'],
    shapes: ['class\\s+CounterPage\\s+extends\\s+StatefulWidget', 'State<\\s*CounterPage\\s*>', 'int\\s+count']
  }),
  exercise({
    id: 'mobile-33-flutter-setstate',
    solution: "import 'package:flutter/material.dart';\nclass CounterPage extends StatefulWidget {\n  @override\n  State<CounterPage> createState() => _CounterState();\n}\nclass _CounterState extends State<CounterPage> {\n  int count = 0;\n  void increment() { setState(() { count++; }); }\n  @override\n  Widget build(BuildContext context) => ElevatedButton(onPressed: increment, child: Text('$count'));\n}", title: 'Redraw the screen after a change', chapter: F, language: DART, xp: 25,
    brief: 'A `setState` call tells Flutter that something changed and the screen must be drawn again. Write a `void` method called `increment` inside the `State` class that raises the `count` field and then calls `setState`.',
    words: ['void', 'increment', 'count', 'setState'],
    shapes: ['void\\s+increment\\s*\\(', 'setState\\s*\\(', 'count\\s*\\+\\+']
  }),
  exercise({
    id: 'mobile-34-flutter-button-action',
    solution: "import 'package:flutter/material.dart';\nclass HomePage extends StatelessWidget {\n  void greet() { debugPrint('Hello'); }\n  @override\n  Widget build(BuildContext context) => Scaffold(body: Column(children: [\n    Text('Welcome'), ElevatedButton(onPressed: greet, child: Text('Say hello')),\n  ]));\n}", title: 'React to a tap', chapter: F, language: DART, xp: 25,
    brief: 'A Flutter `Button` takes an `onPressed` callback that runs when the user taps it. Write a `class` called `HomePage` extending `StatelessWidget` whose `build` method returns a `Scaffold` holding a `Text` and a `Button` with an `onPressed` that calls `greet`.',
    words: ['class', 'HomePage', 'StatelessWidget', 'build', 'Scaffold', 'Text', 'onPressed', 'greet'],
    shapes: ['onPressed\\s*:', 'Button\\s*\\(']
  }),

  /* -- React Native -------------------------------------------------- */
  exercise({
    id: 'mobile-35-react-native-component',
    solution: "import { View, Text } from 'react-native';\nexport function HomeScreen() { return <View><Text>Home</Text></View>; }", title: 'Make the first React Native screen', chapter: N, language: RN, xp: 20,
    brief: 'A React Native screen is a component function that returns `View` and `Text` elements. Write a component function called `HomeScreen` that returns a `View` holding a `Text` reading "Home".',
    words: ['import', 'View', 'Text', 'HomeScreen', 'return'],
    shapes: ['import\\s*\\{[^}]*View[^}]*\\}\\s*from\\s*[\'"]react-native[\'"]', 'function\\s+HomeScreen\\s*\\(', 'return\\s*(?:\\(\\s*)?<']
  }),
  exercise({
    id: 'mobile-36-react-native-stylesheet',
    solution: "import { StyleSheet, Text, View } from 'react-native';\nconst styles = StyleSheet.create({ container: { padding: 16 } });\nexport function HomeScreen() { return <View style={styles.container}><Text>Home</Text></View>; }", title: 'Give the screen its own look', chapter: N, language: RN, xp: 25,
    brief: 'React Native styles are written with `StyleSheet.create` and then applied through a `style` prop. Write a `const` named `styles` built with `StyleSheet.create` holding a `container` style, and apply it to a `View` in a component called `HomeScreen`.',
    words: ['StyleSheet', 'create', 'styles', 'container', 'View', 'style'],
    shapes: ['StyleSheet\\.create\\s*\\(', 'const\\s+styles\\s*=', 'style\\s*=\\s*\\{\\s*styles\\.container']
  })
];

const file = new URL('../docs/data/lab-track-mobile.json', import.meta.url);
const ids = new Set(exercises.map(entry => entry.id));
const extra = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).exercises.filter(entry => !ids.has(entry.id)) : [];
await writeTrack('mobile', [...exercises, ...extra]);
