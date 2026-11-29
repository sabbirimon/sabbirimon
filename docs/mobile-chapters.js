/**
 * The Mobile Lab chapters.
 *
 * The phone path: Swift and Kotlin natively, then Flutter and React
 * Native for the cross-platform work. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

/** The course card the catalog shows for this track. */
export const MOBILE_COURSE = {
  name: 'The Phone Bench: Swift, Kotlin & Cross-Platform',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'Swift values, types and optionals',
    'SwiftUI views, state and lists',
    'Kotlin values, functions and null safety',
    'Android screens, layouts and activities',
    'Flutter widgets, state and rebuilds',
    'React Native components and styling',
    'Persisting data and talking to a server',
    'Testing on a device and on an emulator'
  ],
  outcome: 'Build an app for a phone in your hand: natively in Swift or Kotlin, and across both platforms with Flutter or React Native.',
  needs: 'No prior mobile experience needed. Xcode and Android Studio are both free, and the lab tells you exactly where to get them. A phone is helpful but not required — every exercise runs in an emulator.',
  tools: [
    {
      name: 'Xcode',
      purpose: 'The Apple toolchain. It holds the Swift compiler, the simulator and the debugger, and it is the only place an iOS app is built. Everything in the Swift half of this course happens here.',
      download: 'https://developer.apple.com/xcode/',
      linkText: 'Free from developer.apple.com',
      tutorial: [
        'Download Xcode from the App Store or the developer site, and install it. It is a big download, so start it before you read the chapter.',
        'Open it once and let it install the iOS simulator runtimes. This is the slow part and it happens on first launch.',
        'Choose File > New > Project > App, name it "Notes", and pick SwiftUI for the interface and Swift for the language.',
        'Press the Run button in the top left. The simulator opens and the app runs.',
        'In the simulator, use the Hardware menu > Rotate Left to turn the screen sideways and see the layout adapt.'
      ],
      code: '// The first thing Xcode shows you\nimport SwiftUI\n\n@main\nstruct NotesApp: App {\n    var body: some Scene {\n        WindowGroup {\n            ContentView()\n        }\n    }\n\n// Build: Cmd+B    Run: Cmd+R    Stop: Cmd+.'
    },
    {
      name: 'Android Studio',
      purpose: 'The Google toolchain for the Android half of the course. It carries the Kotlin compiler, the layout editor and the emulator, and it is what you build an Android app in.',
      download: 'https://developer.android.com/studio',
      linkText: 'Free from developer.android.com',
      tutorial: [
        'Download Android Studio and install it. Accept the default SDK components when the installer asks.',
        'On first launch it downloads the SDK and the emulator images. Let it finish — it takes a while.',
        'Choose New Project > Empty Activity, name it "Notes", and set the language to Kotlin.',
        'Press the Run button and pick a running emulator, or create one from the Device Manager.',
        'Run the app and open the Logcat panel at the bottom to watch what the app prints.'
      ],
      code: '// The file Android Studio opens for you\npackage com.example.notes\n\nimport androidx.activity.ComponentActivity\n\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { Text("Hello") }\n    }\n}'
    },
    {
      name: 'Flutter',
      purpose: 'The cross-platform toolkit. One Dart codebase runs on Android, iOS, the web and the desktop, and the hot reload makes the loop between writing and seeing almost instant.',
      download: 'https://docs.flutter.dev/get-started/install',
      linkText: 'Install guide at flutter.dev',
      tutorial: [
        'Install Flutter, then run "flutter doctor" in a terminal. It lists anything still missing.',
        'Run "flutter create notes" to make a project. It writes every platform folder for you.',
        'Run "cd notes" and then "flutter run". The first run builds a toolchain and takes a few minutes.',
        'Change the text in lib/main.dart, then press "r" in the terminal to hot reload and see it change.',
        'Run "flutter devices" to see every target you can build for, including the web server.'
      ],
      code: 'flutter doctor        what is missing\nflutter create notes  make a project\nflutter run           run it\nflutter test          run the tests\nflutter build web     build for the web'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const MOBILE_CHAPTERS = {
  'Mobile · Swift basics': {
    goal: 'Hold values in Swift and know what the type system is doing for you.',
    material: [
      {
        title: 'let and var',
        body: 'Swift asks you to say how a value can change. `let` names a constant and `var` names a variable. The type is usually written after the name, separated by a colon, and Swift infers it when it can.',
        code: 'let name: String = "Imon"   // constant\nvar score = 42                // inferred as Int\nscore = score + 1             // fine, var can change\n\nname = "Someone else"          // error: name is a let'
      },
      {
        title: 'The types you will meet first',
        body: 'Swift has types for whole numbers, decimals, text, true or false, and lists. A decimal is a `Double` and a whole number is an `Int`, and the two do not mix without help.',
        code: 'let count = 10            // Int\nlet price = 19.99           // Double\nlet title = "Swift"          // String\nlet ready = true            // Bool\n\nlet doubled = count * 2\nlet total = Double(count) * price   // convert first',
        chart: {
          kind: 'bar',
          title: 'The Swift types you will meet first',
          caption: 'Swift has no implicit conversion, so the type on the right of the assignment is always checked.',
          data: [
            { label: 'Int', value: 1, color: '#65b2ff' },
            { label: 'Double', value: 1, color: '#95ffa4' },
            { label: 'String', value: 1, color: '#ffb86c' },
            { label: 'Bool', value: 1, color: '#b9a6ff' },
            { label: 'Array', value: 1, color: '#63f2f1' },
            { label: 'Dictionary', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Optionals: the value or nothing',
        body: 'Swift has no null. Instead a type can be wrapped in an optional, which holds a value or nothing at all. You unwrap it with `!` when you are certain, or handle the nil case with `if let`.',
        code: 'let found: String? = nil\nlet name: String? = "Ada"\n\nprint(name!)             // crash if it is nil\n\nif let value = name {\n    print("hello \\(value)")\n} else {\n    print("no name")\n}',
        chart: {
          kind: 'bar',
          title: 'The ways to unwrap an optional',
          caption: 'Each of these asks the same question in a different way: is there a value here?',
          data: [
            { label: 'if let', value: 1, color: '#95ffa4' },
            { label: 'guard let', value: 1, color: '#65b2ff' },
            { label: '?? — default', value: 1, color: '#ffb86c' },
            { label: '! — force', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'String interpolation',
        body: 'A backslash before a name puts the value into a string. It is the usual way to show a number in the middle of a sentence, and it works with any type.',
        code: 'let name = "Imon"\nlet score = 42\n\nlet line = "\\(name) scored \\(score) points"\nprint(line)   // Imon scored 42 points'
      },
      {
        title: 'Collections',
        body: 'An array holds values in order and a dictionary holds them by key. Both are declared with brackets or braces and both know their own type.',
        code: 'var topics = ["Swift", "SwiftUI", "Kotlin"]\ntopics.append("Flutter")\n\nvar scores: [String: Int] = ["Imon": 42, "Ada": 91]\nscores["Grace"] = 77\n\nfor (title, score) in scores {\n    print("\\(title): \\(score)")\n}'
      },
      {
        title: 'Functions',
        body: 'A function takes parameters and returns a value. The type of every parameter and of the return value is written out, which is what lets the compiler catch mistakes.',
        code: 'func greet(name: String, greeting: String = "Hello") -> String {\n    return "\\(greeting), \\(name)!"\n}\n\nprint(greet(name: "Imon"))\nprint(greet(name: "Ada", greeting: "Good morning"))'
      }
    ],
    exam: 'Declare a constant and a variable, name the types you have used, and write a function with a default parameter.',
    outcome: 'You can hold values in Swift and read a piece of Swift that uses every type you meet in this course.'
  },

  'Mobile · SwiftUI': {
    goal: 'Build a screen out of views and keep the values that change.',
    material: [
      {
        title: 'A view is a value that describes a piece of the screen',
        body: 'SwiftUI does not draw anything itself. A view is a struct that describes what should be on the screen, and the framework re-renders it when something changes. A screen is usually a stack of views.',
        code: 'import SwiftUI\n\nstruct ContentView: View {\n    var body: some View {\n        VStack(alignment: .leading, spacing: 12) {\n            Text("Notes")\n                .font(.largeTitle)\n            Text("Three things to write down")\n                .foregroundStyle(.secondary)\n        }\n        .padding()\n    }\n}'
      },
      {
        title: 'Stacks put things in a row or a column',
        body: 'VStack stacks vertically, HStack stacks horizontally and ZStack puts things on top of each other. The spacing argument sets the gap between them, and padding sets the gap to the edge of the screen.',
        code: 'VStack(spacing: 8) {          // one under the other\n    Text("Title")\n    Text("Body")\n}\n\nHStack(spacing: 8) {          // side by side\n    Image(systemName: "star")\n    Text("12 saved")\n}\n\nZStack {                     // on top of each other\n    Color.blue\n    Text("Overlay")\n}'
      },
      {
        title: 'State is a value the framework watches',
        body: 'The `@State` property wrapper marks a value as the source of truth for the view. Change it and SwiftUI rebuilds the view that reads it. Anything a person can change on the screen needs to be state.',
        code: 'struct Counter: View {\n    @State private var count = 0\n\n    var body: some View {\n        VStack {\n            Text("Tapped \\(count) times")\n            Button("Add one") {\n                count += 1\n            }\n        }\n    }\n}'
      },
      {
        title: 'Bindings let a child change the parent value',
        body: 'When a child view needs to change a value its parent owns, the parent passes a binding. A binding is written with `$` on a state property, and it gives the child read and write access to the same storage.',
        code: 'struct Parent: View {\n    @State private var title = ""\n\n    var body: some View {\n        VStack {\n            TextField("Title", text: $title)   // $ makes a binding\n            Text("You typed \\(title)")\n        }\n    }\n}'
      },
      {
        title: 'Lists repeat a row',
        body: 'A `List` takes an array and a closure that draws one row for each element. The element is identified so the list can tell rows apart when they change, which is why the id parameter matters.',
        code: 'struct Topic: Identifiable {\n    let id = UUID()\n    let title: String\n}\n\nstruct TopicList: View {\n    var topics: [Topic] = [Topic(title: "Swift"), Topic(title: "SwiftUI")]\n\n    var body: some View {\n        List(topics) { topic in\n            HStack {\n                Text(topic.title)\n                Spacer()\n                Image(systemName: "chevron.right")\n            }\n        }\n    }\n}'
      },
      {
        title: 'Navigation and the toolbar',
        body: 'A `NavigationStack` holds a stack of screens, and `.navigationTitle` names the current one. The toolbar adds buttons to the bar at the top, which is where the actions of a screen belong.',
        code: 'NavigationStack {\n    List {\n        NavigationLink("Settings") {\n            Text("The settings screen")\n        }\n    }\n    .navigationTitle("Notes")\n    .toolbar {\n        ToolbarItem(placement: .topBarTrailing) {\n            Button { print("new note") } label: {\n                Label("New", systemImage: "plus")\n            }\n        }\n    }\n}'
      }
    ],
    exam: 'Write a view with a stack of text, hold a value in `@State`, and show a list of rows.',
    outcome: 'You can put a screen together out of views and make it react when a value changes.'
  },

  'Mobile · Android': {
    goal: 'Build an Android screen in Kotlin and know how the activity fits in.',
    material: [
      {
        title: 'val and var in Kotlin',
        body: 'Kotlin uses `val` for a value that does not change and `var` for one that does. The type can be written out or left to the compiler, and Kotlin infers it very well.',
        code: 'val name: String = "Imon"\nvar score = 42\nscore = score + 1\n\n// A single-expression function, no body needed\nfun double(n: Int): Int = n * 2'
      },
      {
        title: 'String templates',
        body: 'A dollar sign followed by a name puts the value into a string. It is shorter than the string concatenation you would write in Java and it is the normal way to show a value in the middle of a sentence.',
        code: 'val name = "Imon"\nval score = 42\n\nval line = "$name scored $score points"\nval money = "The price is ${price * 2}"   // braces for expressions'
      },
      {
        title: 'Functions, defaults and named arguments',
        body: 'Kotlin functions take parameters in brackets, and each parameter can have a default. Calls can name the arguments, which makes a long call readable and stops the order mattering.',
        code: 'fun greet(name: String, greeting: String = "Hello"): String {\n    return "$greeting, $name!"\n}\n\nval a = greet("Imon")\nval b = greet(greeting: "Good morning", name: "Ada")'
      },
      {
        title: 'Lists',
        body: 'A list holds values in order, and the standard library has a function for each thing you want to do to it. The lambdas in braces say what to do with each element.',
        code: 'val topics = listOf("Kotlin", "Android", "Compose")\nval upper = topics.map { it.uppercase() }\nval long = topics.filter { it.length > 6 }\nval total = topics.sumOf { it.length }\n\nfor ((index, topic) in topics.withIndex()) {\n    println("$index: $topic")\n}'
      },
      {
        title: 'Null is part of the type',
        body: 'Kotlin makes nullability part of the type, so the compiler will not let you use a value that might be null. A `?` marks a nullable type and `!!` asserts that it is not null.',
        code: 'val name: String = "Ada"\nval maybe: String? = null\n\nprintln(name.length)      // fine\n// println(maybe.length)   // error, it might be null\n\nprintln(maybe?.length ?: 0)   // safe call and default\nprintln(maybe!!.length)       // assert, crashes if it is null'
      },
      {
        title: 'The activity and the composable screen',
        body: 'An activity is the entry point the system starts. In Jetpack Compose the screen inside it is a composable function marked with `@Composable`, and it describes what should be on the screen.',
        code: 'class MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent {\n            MaterialTheme {\n                NotesScreen()\n            }\n        }\n    }\n}\n\n@Composable\nfun NotesScreen() {\n    var count by remember { mutableStateOf(0) }\n    Column {\n        Text("Tapped $count times")\n        Button(onClick = { count++ }) { Text("Add one") }\n    }\n}',
        chart: {
          kind: 'bar',
          title: 'The parts of an Android screen',
          caption: 'The activity hosts the screen and the composable draws it. The state lives above both.',
          data: [
            { label: 'Activity', value: 1, color: '#65b2ff' },
            { label: 'Composable', value: 1, color: '#95ffa4' },
            { label: 'State', value: 1, color: '#ffb86c' },
            { label: 'ViewModel', value: 1, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Declare a value, write a function with a default parameter, handle a nullable value and describe what an activity does.',
    outcome: 'You can write the Kotlin behind an Android screen and know which part of the framework it fits into.'
  },

  'Mobile · Flutter': {
    goal: 'Build a Flutter screen out of widgets and make it rebuild when state changes.',
    material: [
      {
        title: 'A widget describes a piece of the screen',
        body: 'Everything in Flutter is a widget, including the things that lay out other widgets. A screen is normally a tree of them, and the tree is rebuilt rather than mutated.',
        code: "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const NotesApp());\n\nclass NotesApp extends StatelessWidget {\n  const NotesApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(title: const Text('Notes')),\n        body: const Center(child: Text('Nothing here yet')),\n      ),\n    );\n  }\n}",
        video: {
          url: 'https://www.youtube.com/watch?v=0-S5a0eXPoc',
          title: 'React Native tutorial for beginners',
          author: 'Programming with Mosh',
          caption: 'The same component model in a different toolkit, which makes the difference between the two obvious.'
        }
      },
      {
        title: 'Column, Row and Stack',
        body: 'A Column lays its children out vertically, a Row horizontally and a Stack on top of each other. The mainAxisAlignment decides where the children sit along the main axis and crossAxisAlignment across the other one.',
        code: "Column(\n  mainAxisAlignment: MainAxisAlignment.center,\n  crossAxisAlignment: CrossAxisAlignment.start,\n  children: [\n    const Text('Title'),\n    const Text('Body'),\n  ],\n)"
      },
      {
        title: 'State that survives a rebuild',
        body: 'A plain variable inside a build method is thrown away every time the screen rebuilds. `setState` tells Flutter that something changed and asks it to build again, and the variable must be a field of the widget for it to survive.',
        code: "class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() => _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int count = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return Column(children: [\n      Text('Tapped $count times'),\n      ElevatedButton(\n        onPressed: () => setState(() { count++; }),\n        child: const Text('Add one'),\n      ),\n    ]);\n  }\n}"
      },
      {
        title: 'Lists build only what is on screen',
        body: 'A ListView asks for the rows it is about to show rather than building every row in the data. The itemBuilder gives the index and expects the widget for that row, which is what keeps a long list fast.',
        code: "ListView.builder(\n  itemCount: topics.length,\n  itemBuilder: (context, index) {\n    final topic = topics[index];\n    return ListTile(\n      leading: const Icon(Icons.book),\n      title: Text(topic),\n      subtitle: const Text('Tap to open'),\n    );\n  },\n)"
      },
      {
        title: 'Reading the state from the tree',
        body: 'Flutter keeps its state in a tree above the screen, and a widget reads it with `Provider`, `Bloc` or a plain `InheritedWidget`. The value is read with `context.watch` or `context.select`, and a change rebuilds only what reads it.',
        code: 'final count = context.watch<CounterModel>().count;\nfinal name = context.select<NoteModel, String>((m) => m.title);\n\n// Change it from anywhere that has the model\ncontext.read<CounterModel>().increment();'
      }
    ],
    exam: 'Write a Flutter screen with a column and a list, and hold a counter in state that survives a rebuild.',
    outcome: 'You can build a Flutter screen and make it respond to a change without reloading.'
  },

  'Mobile · React Native': {
    goal: 'Write a React Native screen and see how it differs from a web page.',
    material: [
      {
        title: 'A screen is a component',
        body: 'React Native uses the same component model as the web, but the components are phone widgets rather than HTML elements. A view is the box, a text is the label and an image is the picture.',
        code: "import React from 'react';\nimport { View, Text, StyleSheet } from 'react-native';\n\nexport default function NotesScreen() {\n  return (\n    <View style={styles.screen}>\n      <Text style={styles.title}>Notes</Text>\n      <Text style={styles.body}>Three things to write down</Text>\n    </View>\n  );\n}",
        video: {
          url: 'https://www.youtube.com/watch?v=0-S5a0eXPoc',
          title: 'React Native tutorial for beginners',
          author: 'Programming with Mosh',
          caption: 'A whole app built from components, with the same component model the chapter describes.'
        }
      },
      {
        title: 'Styles are objects, not stylesheets',
        body: 'A style in React Native is a plain JavaScript object with camelCase property names, and it is passed as the style prop. There is no separate stylesheet file, so the styles sit next to the markup they describe.',
        code: "const styles = StyleSheet.create({\n  screen: { flex: 1, padding: 24, backgroundColor: '#101418' },\n  title: { fontSize: 32, fontWeight: '700', color: '#ffffff' },\n  body: { fontSize: 16, color: '#9aa4b2', marginTop: 8 },\n});\n\n// <View style={styles.screen}>"
      },
      {
        title: 'Flexbox is the layout model',
        body: 'React Native uses flexbox, and the default direction is a column, unlike the web. The flex property says how a child shares the leftover space along the main axis, which is how a row of buttons divides a screen.',
        code: '<View style={{ flexDirection: \'row\', gap: 12 }}>\n  <View style={{ flex: 1 }}><Button title="One" /></View>\n  <View style={{ flex: 2 }}><Button title="Two" /></View>\n</View>',
        chart: {
          kind: 'bar',
          title: 'The flexbox properties',
          caption: 'The direction decides the main axis, and the justify and align properties place things on the two axes.',
          data: [
            { label: 'flexDirection', value: 1, color: '#65b2ff' },
            { label: 'justifyContent', value: 1, color: '#95ffa4' },
            { label: 'alignItems', value: 1, color: '#ffb86c' },
            { label: 'flex', value: 1, color: '#b9a6ff' },
            { label: 'gap', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'State is a hook',
        body: 'A function component holds its state with `useState`. The setter asks React to render the component again, and the new value is available on the next render.',
        code: 'import { useState } from \'react\';\nimport { Button, Text, View } from \'react-native\';\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <View>\n      <Text>Tapped {count} times</Text>\n      <Button title="Add one" onPress={() => setCount(count + 1)} />\n    </View>\n  );\n}'
      }
    ],
    exam: 'Write a React Native screen with a view, a text and a style object, and hold a value in state.',
    outcome: 'You can write a React Native screen and know how its layout and state differ from the web.'
  }
};
