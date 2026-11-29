/**
 * The Mobile Lab chapters.
 *
 * The Mobile Lab chapters.
 * 
 * The phone path: Swift and Kotlin natively, then Flutter and React
 * Native for the cross-platform work. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const MOBILE_COURSE = {
  name: 'The Phone Bench: Swift, Kotlin & Cross-Platform',
  level: 'Beginner to Intermediate',
  hours: 'About 60 hours',
  free: true,
  topics: [
    'Swift values, types and optionals',
    'SwiftUI views, state and lists',
    'Swift concurrency, async and await',
    'Kotlin values, functions and null safety',
    'Android screens, layouts and activities',
    'Android architecture, view models and navigation',
    'Flutter widgets, state and rebuilds',
    'Flutter layout, navigation and state management',
    'React Native components and styling',
    'React Native navigation, lists and the platform API',
    'Layout that adapts to the screen',
    'Talking to a server and storing the data',
    'Testing on a device and on an emulator',
    'Signing, releasing and watching it in the store'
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
        'Download Android Studio and install it. The first launch installs the Android SDK as well, so give it time.',
        'Choose File > New > New Project > Empty Activity, and pick Kotlin as the language.',
        'Let the Gradle sync finish before you touch anything. The build takes a while the first time and gets much faster after.',
        'Press Run and choose the emulator. The app appears on the virtual phone.',
        'Open the running app on the emulator and use Logcat (Alt+6) to see what the app printed.'
      ],
      code: '// In app/src/main/java/.../MainActivity.kt\npackage com.example.notes\n\nimport android.os.Bundle\nimport androidx.activity.ComponentActivity\nimport androidx.activity.compose.setContent\n\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { Text("Hello") }\n    }\n}'
    },
    {
      name: 'Flutter',
      purpose: 'The Google toolkit that draws the same screen on both platforms from one codebase. It carries its own layout engine and its own widget set, and it is the middle path between the two native toolkits.',
      download: 'https://docs.flutter.dev/get-started/install',
      linkText: 'Free from docs.flutter.dev',
      tutorial: [
        'Install Flutter, then run "flutter doctor" to check the toolchain is complete.',
        'Create a project with "flutter create notes" and open it in an editor.',
        'Run "flutter run" and pick a device from the list.',
        'Change the text in lib/main.dart and press the hot reload key (r) to see the change without a restart.',
        'Run "flutter test" to see the test runner work.'
      ],
      code: 'flutter doctor\nflutter create notes\ncd notes\nflutter run\nflutter test'
    },
    {
      name: 'React Native',
      purpose: 'The Meta toolkit that draws a phone screen with React components. You already know the component model from the React track, so this half of the course is mostly about what is different on a phone.',
      download: 'https://reactnative.dev/docs/environment-setup',
      linkText: 'The React Native docs',
      tutorial: [
        'Install Node, the Android Studio or Xcode toolchain, and the React Native CLI.',
        'Create a project with "npx @react-native-community/cli init Notes".',
        'Start Metro with "npx react-native start" and leave it running in its own terminal.',
        'Run "npx react-native run-android" or "run-ios" to build and install the app.',
        'Edit App.tsx and press r to reload the screen.'
      ],
      code: 'npx @react-native-community/cli init Notes\ncd Notes\nnpm start\nnpx react-native run-android'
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
        body: 'Swift has two ways to make a name. `let` makes a constant, whose value is set once and never changed. `var` makes a variable, whose value can change. Swift is strict here: a constant that is never changed is not a warning but an error, so the compiler tells you when a value should have been a constant.',
        code: 'let name = "Sabbir"\nvar count = 3\n\ncount = count + 1   // fine\nname = "Someone"    // error: name is a constant'
      },
      {
        title: 'The types you will meet first',
        body: 'Swift is strongly typed and the type is usually written out. `Int` is a whole number, `Double` is a decimal, `String` is text, `Bool` is true or false, and `Char` is one character. The compiler infers the type from the value, so `let count = 3` is an Int without you saying so, and the type is fixed once it is set.',
        code: 'let count = 3           // Int\nlet price = 19.99       // Double\nlet title = "Notes"     // String\nlet isDone = false      // Bool\nlet letter: Character = "S"\n\nlet total = 1 + 2       // Int\nlet sum = 1 + 2.5      // Double, because 2.5 is',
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
        body: 'An optional is a value that may or may not be there. It is written with a question mark, and reading it always needs the unwrapping, which is the compiler insisting you say what happens when there is nothing. `if let` unwraps and only runs the block when the value is there, and `guard let` does the same but leaves the function when there is not.',
        code: 'let maybeName: String? = "Sabbir"\n\nif let name = maybeName {\n    print("Hello \\(name)")\n}\n\nfunc greet(from value: String?) {\n    guard let value = value else { return }\n    print("Hello \\(value)")\n}',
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
        body: 'A string can hold a computed value inside it with `\\( )`. The expression inside the brackets is any Swift expression, and its result is turned into text. It is the only way to build a sentence out of a number and a name.',
        code: 'let name = "Sabbir"\nlet count = 3\n\nlet message = "\\(name) has \\(count) notes"\nlet total = "\\(count * 2) items"\n\nprint("The file is \\(#file)")'
      },
      {
        title: 'Collections',
        body: 'An array holds values in order, and a dictionary holds values under keys. Both are written with brackets, and the type of the contents is written after the colon. A dictionary has no order, so when you need one you sort it yourself.',
        code: 'var notes: [String] = ["first", "second"]\nnotes.append("third")\n\nvar counts: [String: Int] = ["notes": 3, "photos": 12]\ncounts["notes"] = counts["notes"] ?? 0 + 1\n\nfor (index, note) in notes.enumerated() {\n    print("\\(index): \\(note)")\n}'
      },
      {
        title: 'Functions',
        body: 'A function takes parameters and returns a value. Swift names the type of each parameter and the type of the result, so the compiler checks every call. A parameter with a default value can be left out, and a function with no return value is written with `Void` or with nothing at all.',
        code: 'func greet(name: String, greeting: String = "Hello") -> String {\n    return "\\(greeting), \\(name)"\n}\n\nlet message = greet(name: "Sabbir")\nlet other = greet(name: "Sabbir", greeting: "Salaam")\n\nfunc log(_ message: String) {   // _ hides the label\n    print(message)\n}'
      },
      {
        title: 'Structs, classes and the difference',
        body: 'A struct is a value: copying it copies the contents, and two copies never share anything. A class is a reference: copying it makes a second name for the same object. That one difference explains why a struct passed into a function cannot be changed by it, and why a class can. Most Swift types are structs, and the value behaviour is the safer default.',
        code: 'struct Point {\n    var x: Int\n    var y: Int\n}\n\nvar a = Point(x: 1, y: 2)\nvar b = a\nb.x = 99\nprint(a.x)   // 1, because a was copied\n\nfinal class Counter {\n    var value = 0\n}\n\nlet c1 = Counter()\nlet c2 = c1\nc2.value = 5\nprint(c1.value)  // 5, because both names point at one object'
      },
      {
        title: 'Protocols and extensions',
        body: 'A protocol is a list of requirements that a type promises to meet, and a type conforms to it with a colon. Extensions add methods to a type you did not write, which is how Swift gives every type a `map` and a `filter`. Together they are how Swift gets its flexibility without inheritance.',
        code: 'protocol Describable {\n    var description: String { get }\n}\n\nstruct Point: Describable {\n    let x: Int, y: Int\n    var description: String { return "(\\(x), \\(y))" }\n}\n\n// Add to a type you did not write\nextension Int {\n    var isEven: Bool { return self % 2 == 0 }\n}'
      }
    ],
    exam: 'Write a struct with two fields, a function that takes it and returns a string, and a piece of code that unwraps an optional safely.',
    outcome: 'You can hold values in Swift, choose between a struct and a class, and handle a value that may not be there.'
  },
  'Mobile · SwiftUI': {
    goal: 'Build a screen out of views and keep the values that change.',
    material: [
      {
        title: 'A view is a value that describes a piece of the screen',
        body: 'A SwiftUI view is a struct with a `body` that returns other views. It is a description of what the screen should look like, not the screen itself, and the framework turns the description into pixels. That is why a view is cheap to make and why you never build one by hand.',
        code: 'import SwiftUI\n\nstruct ContentView: View {\n    var body: some View {\n        VStack {\n            Text("Hello")\n            Text("World")\n        }\n    }\n}\n\n@main\nstruct NotesApp: App {\n    var body: some Scene {\n        WindowGroup { ContentView() }\n    }\n}'
      },
      {
        title: 'Stacks put things in a row or a column',
        body: 'A stack is a view that arranges its children. `VStack` puts them in a column, `HStack` in a row, and `ZStack` puts them on top of each other. The spacing between them is set with `spacing`, and the alignment with `alignment`. Everything on a screen is a stack of things.',
        code: 'VStack(alignment: .leading, spacing: 12) {\n    Text("Title").font(.title)\n    HStack {\n        Text("Subtitle")\n        Spacer()\n        Text("3 items")\n    }\n    .foregroundStyle(.secondary)\n}'
      },
      {
        title: 'State is a value the framework watches',
        body: '`@State` holds a value in a place the framework owns, so it survives the view being rebuilt and it tells the framework when it changes. Every view that reads the state is rebuilt when it does. The property wrapper is the whole mechanism: `@State var count = 0`.',
        code: 'struct Counter: View {\n    @State private var count = 0\n\n    var body: some View {\n        VStack {\n            Text("\\(count)")\n            Button("Add one") {\n                count += 1\n            }\n        }\n    }\n}'
      },
      {
        title: 'Bindings let a child change the parent value',
        body: 'A binding is a two-way link to a value. The `$` prefix turns a state property into a binding, and a binding is what `TextField` and `Toggle` need, because they have to read the value and write it back. Passing the value itself would let the child change its own copy and the parent would never know.',
        code: 'struct Form: View {\n    @State private var name = ""\n    @State private var isOn = false\n\n    var body: some View {\n        Form {\n            TextField("Name", text: $name)\n            Toggle("Enabled", isOn: $isOn)\n        }\n    }\n}'
      },
      {
        title: 'Lists repeat a row',
        body: '`List` draws a scrolling list and gives each row a fresh identity, so the framework knows which row changed. `ForEach` needs a stable identifier for each item, and a row is a view of its own. A list is lazy: the rows off the screen are not built until they scroll into view.',
        code: 'struct Note: Identifiable {\n    let id = UUID()\n    let title: String\n}\n\nstruct NotesList: View {\n    let notes: [Note]\n\n    var body: some View {\n        List(notes) { note in\n            HStack {\n                Text(note.title)\n                Spacer()\n            }\n        }\n    }\n}'
      },
      {
        title: 'Navigation and the toolbar',
        body: '`NavigationStack` holds a stack of screens, and `NavigationLink` pushes a new one. The toolbar is where the buttons of a screen live, and its placement is chosen with `ToolbarItemPlacement`. A sheet is a screen that arrives over the current one and can be dismissed.',
        code: 'struct Root: View {\n    var body: some View {\n        NavigationStack {\n            List {\n                NavigationLink("Details") {\n                    DetailView()\n                }\n            }\n            .navigationTitle("Notes")\n            .toolbar {\n                ToolbarItem(placement: .primaryAction) {\n                    Button("Add") { print("add") }\n                }\n            }\n        }\n    }\n}'
      },
      {
        title: 'The environment and the observable object',
        body: 'A plain view cannot change data it does not own. The modern way is an observable object: a class marked `@Observable` whose properties the framework watches, read anywhere with `@Environment`. The view asks for the model and the framework injects it, so the screen does not have to be handed the data.',
        code: 'import Observation\n\n@Observable\nfinal class NotesModel {\n    var notes: [String] = []\n    func add(_ note: String) { notes.append(note) }\n}\n\nstruct Root: View {\n    @Environment(NotesModel.self) private var model\n\n    var body: some View {\n        List(model.notes, id: \\.self) { Text($0) }\n    }\n}'
      }
    ],
    exam: 'Write a SwiftUI screen with a state value, a button that changes it, a list of items and a navigation link.',
    outcome: 'You can build a screen out of views and hold the values that change.'
  },
  'Mobile · Swift concurrency': {
    goal: 'Do the slow work without freezing the screen, and keep the data safe.',
    material: [
      {
        title: 'The main actor and the main thread',
        body: 'Everything the user sees happens on the main thread, and a long task there freezes the screen. Swift concurrency lets the slow work happen elsewhere. The rule the compiler enforces is that anything touching the interface has to be on the main actor, so the fix for a frozen screen is usually to mark the method that does the slow work as `async` and to let the framework hop back.',
        code: 'import SwiftUI\n\nstruct Loader: View {\n    @State private var text = "Loading…"\n\n    var body: some View {\n        Text(text)\n            .task {                 // runs when the view appears\n                text = await fetch()\n            }\n    }\n}'
      },
      {
        title: 'async, await and a task',
        body: '`async` marks a function that can wait, and `await` marks the place where it does. A call to a network function is usually async because the answer is not known yet. A `Task` starts the work and can be cancelled, which is what `.task` and `.task(id:)` in SwiftUI use.',
        code: 'func load() async throws -> Data {\n    let (data, _) = try await URLSession.shared.data(from: url)\n    return data\n}\n\n// Start it and do not wait\nTask {\n    let result = try? await load()\n}\n\n// Wait for it\nlet result = try await load()'
      },
      {
        title: 'Actors and the data they protect',
        body: 'An actor is a reference type that only one piece of code may touch at a time, so the data inside it cannot be read while it is being changed. Accessing it from outside is always an `await`, because you have to wait until the actor is free. That is how a shared cache or a counter is written without a lock.',
        code: 'actor Counter {\n    private var value = 0\n\n    func increment() {\n        value += 1\n    }\n\n    func current() -> Int {\n        value\n    }\n}\n\nlet counter = Counter()\nawait counter.increment()\nlet n = await counter.current()'
      },
      {
        title: 'async let and the task group',
        body: 'When two slow things are independent, waiting for them one after the other is wasted time. `async let` starts both at once. A task group is the general form: it runs child tasks concurrently and collects their results, and if one throws, the group cancels the others.',
        code: '// Two independent calls at the same time\nasync let user = fetchUser()\nasync let posts = fetchPosts()\n\nlet (u, p) = await (user, posts)\n\n// The general form\nawait withTaskGroup(of: String.self) { group in\n    for url in urls {\n        group.addTask { await fetch(url) }\n    }\n    for await result in group {\n        print(result)\n    }\n}'
      },
      {
        title: 'Cancellation and timeouts',
        body: 'A task that is no longer needed should stop, and that is what cancellation is for. The task itself is not killed: it checks whether it was cancelled and returns. A timeout is a task group where one child throws after a delay and the others are cancelled with it.',
        code: 'func work() async throws -> Data {\n    try Task.checkCancellation()\n    let data = try await fetch()\n    try Task.checkCancellation()\n    return data\n}\n\n// A timeout\ntry await withThrowingTaskGroup(of: Data.self) { group in\n    group.addTask { try await work() }\n    group.addTask {\n        try await Task.sleep(for: .seconds(5))\n        throw TimeoutError()\n    }\n    return try await group.next()!\n}'
      },
      {
        title: 'The URLSession and the network',
        body: 'A real request goes out through `URLSession`, which is async by nature. The response gives you the data, the response itself and an error, and the status code has to be checked by hand because the session does not throw for a 404. A JSON response is decoded with `JSONDecoder`, and the model has to match the JSON exactly.',
        code: 'struct Note: Decodable {\n    let id: Int\n    let title: String\n}\n\nfunc fetchNotes() async throws -> [Note] {\n    let (data, response) = try await URLSession.shared.data(from: url)\n    guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {\n        throw URLError(.badServerResponse)\n    }\n    return try JSONDecoder().decode([Note].self, from: data)\n}'
      }
    ],
    exam: 'Write an async function that loads a list of items over the network, and an actor that counts how many times it was called.',
    outcome: 'You can do slow work without freezing the screen, and you know how to keep shared data safe.'
  },
  'Mobile · Android': {
    goal: 'Build an Android screen in Kotlin and know how the activity fits in.',
    material: [
      {
        title: 'val and var in Kotlin',
        body: '`val` is a read-only value and `var` is a mutable one, and the type is written after the colon. Kotlin infers it too, but the type of a property is fixed once it is set, which is the same rule as Swift.',
        code: 'val name: String = "Sabbir"\nvar count: Int = 3\n\ncount = count + 1\n\n// name = "Other"   error: val cannot be reassigned'
      },
      {
        title: 'String templates',
        body: 'A Kotlin string can hold a computed value with the dollar sign and braces. The braces are needed when the expression is anything more than a plain name, and without them the string ends at the first letter of the expression.',
        code: 'val name = "Sabbir"\nval count = 3\n\nval message = "$name has $count notes"\nval total = "${count * 2} items"\nval first = "$name"      // fine\n// val broken = "$namex" // reads the variable namex'
      },
      {
        title: 'Functions, defaults and named arguments',
        body: 'A Kotlin function writes its parameters in parentheses and its result after a colon. A parameter may have a default, and a call may name the arguments it passes, which is how you skip a parameter in the middle. Named arguments make a call read like a sentence.',
        code: 'fun greet(name: String, greeting: String = "Hello"): String {\n    return "$greeting, $name"\\n}\n\nval a = greet("Sabbir")\nval b = greet("Sabbir", "Salaam")\nval c = greet(greeting = "Salaam", name = "Sabbir")'
      },
      {
        title: 'Lists',
        body: 'A `List` is an ordered sequence and a `Map` is a set of key-value pairs. Both are read-only by default, and the mutable versions are called `MutableList` and `MutableMap`. The functions that return a new collection instead of changing the old one are the ones worth reaching for.',
        code: 'val notes = listOf("first", "second")\nval counts = mapOf("notes" to 3, "photos" to 12)\n\nval mutable = mutableListOf<String>()\nmutable.add("third")\n\nval longer = notes + "third"\nval upper = notes.map { it.uppercase() }\nval found = notes.filter { it.length > 5 }'
      },
      {
        title: 'Null is part of the type',
        body: 'Kotlin has no `null` unless the type says so. A `String` cannot be null, and a `String?` can be. The compiler then forces you to deal with the null case, either with a safe call, with the elvis operator or with a check. That is the difference between a language that crashes and one that asks.',
        code: 'val name: String? = null\n\nval length = name?.length          // null if name is null\nval fallback = name ?: "unknown"  // the value if name is null\n\nval forced = name!!               // crashes if it is null\n\nif (name != null) {\n    println(name.length)          // smart cast, no !! needed\n}'
      },
      {
        title: 'The activity and the composable screen',
        body: 'An activity is the entry point the system starts and owns. The modern way to draw the screen is a composable: a function that takes state and returns UI, and can be previewed without running the app. The activity sets the content and the composable does the drawing.',
        code: 'class MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent {\n            NotesScreen()\n        }\n    }\n}\n\n@Composable\nfun NotesScreen() {\n    Column(modifier = Modifier.padding(24.dp)) {\n        Text("Notes", style = MaterialTheme.typography.headlineMedium)\n        Button(onClick = { /* tap */ }) {\n            Text("Add")\n        }\n    }\n}',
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
      },
      {
        title: 'Data classes, objects and companions',
        body: 'A data class generates the equality, the hash and the readable description for you, which is what makes a list of them comparable. An `object` is a singleton with one instance for the whole program. A `companion object` holds the members that belong to the class rather than to an instance, and it is where the factory functions live.',
        code: 'data class Note(val id: Int, val title: String)\n\n// Two notes with the same fields are equal\nassert(Note(1, "a") == Note(1, "a"))\n\nobject Config {\n    const val baseUrl = "https://api.example.com"\n}\n\nclass NotesRepository {\n    companion object {\n        fun create(): NotesRepository = NotesRepository()\n    }\n}'
      }
    ],
    exam: 'Write a Kotlin composable screen with a text and a button, and a data class that holds a note.',
    outcome: 'You can build an Android screen in Kotlin and know how the activity fits around it.'
  },
  'Mobile · Android architecture': {
    goal: 'Keep the screen, the state and the data apart so the app survives being rebuilt.',
    material: [
      {
        title: 'Why the screen should not fetch the data',
        body: 'A composable is a function of its state, and the framework may call it again at any time. If it fetches the data itself, the fetch runs again on every rebuild. The fix is to put the data in a view model that outlives the screen, and the screen only reads from it.',
        code: 'class NotesViewModel : ViewModel() {\n    private val _notes = MutableStateFlow<List<Note>>(emptyList())\n    val notes: StateFlow<List<Note>> = _notes.asStateFlow()\n\n    fun load() {\n        viewModelScope.launch {\n            _notes.value = repository.fetch()\n        }\n    }\n}'
      },
      {
        title: 'StateFlow and the state in one place',
        body: 'A `StateFlow` holds a value and tells whoever is watching when it changes. The screen collects it with `collectAsState`, and the composable is redrawn when the value does. `MutableStateFlow` is the writable one and `StateFlow` is the read-only one, so the screen cannot change the data by accident.',
        code: 'val notes by viewModel.notes.collectAsState()\n\nLazyColumn {\n    items(notes) { note ->\n        Text(note.title)\n    }\n}'
      },
      {
        title: 'The repository and the data source',
        body: 'A repository is the boundary between the app and where the data comes from. The screen and the view model talk to the repository, and the repository decides whether that is a network call, a database or a fake list for the tests. This is the seam that makes the app testable without a server.',
        code: 'interface NotesRepository {\n    suspend fun fetch(): List<Note>\n}\n\nclass NetworkNotesRepository(\n    private val api: NotesApi\n) : NotesRepository {\n    override suspend fun fetch(): List<Note> = api.getNotes()\n}\n\n// The test uses this one\nclass FakeNotesRepository : NotesRepository {\n    override suspend fun fetch() = listOf(Note(1, "test"))\n}'
      },
      {
        title: 'Coroutines and the scope that ends with the screen',
        body: 'A coroutine is work that can wait. It has to live in a scope, and the scope decides when it is cancelled. `viewModelScope` is tied to the view model and is cancelled when the view model goes. `lifecycleScope` is tied to the screen. Starting a coroutine in `GlobalScope` is a mistake, because nothing cancels it.',
        code: '// In a view model\nviewModelScope.launch {\n    val data = repository.fetch()\n    _state.value = data\n}\n\n// In a composable\nval scope = rememberCoroutineScope()\nButton(onClick = { scope.launch { doThing() } }) { Text("Go") }\n\n// In an activity\nlifecycleScope.launch { /* cancelled with the activity */ }'
      },
      {
        title: 'Navigation between screens',
        body: 'The navigation library holds the route stack. A route is a string, a destination is a composable, and a NavHost holds them all. The back stack is the list of screens behind the current one, and it is what the system back button pops.',
        code: 'NavHost(navController, startDestination = "notes") {\n    composable("notes") {\n        NotesScreen(onOpen = { navController.navigate("detail/$it") })\n    }\n    composable("detail/{id}") { entry ->\n        DetailScreen(id = entry.arguments?.getString("id").orEmpty())\n    }\n}\n\nnavController.popBackStack()   // the system back button'
      },
      {
        title: 'The manifest, the permission and the privacy note',
        body: 'The manifest declares the parts of the app the system must know about: the activities, the permissions and the exported components. A dangerous permission such as the camera is only granted if the app explains why, and the app has to say so in its store listing as well.',
        code: '<uses-permission android:name="android.permission.CAMERA" />\n\n<application android:label="Notes">\n    <activity\n        android:name=".MainActivity"\n        android:exported="true">\n        <intent-filter>\n            <action android:name="android.intent.action.MAIN" />\n            <category android:name="android.intent.category.LAUNCHER" />\n        </intent-filter>\n    </activity>\n</application>'
      }
    ],
    exam: 'Write a view model that loads a list through a repository, and a screen that collects the state and shows it.',
    outcome: 'You can keep the screen, the state and the data apart, and you know why the screen must not fetch the data itself.'
  },
  'Mobile · Flutter': {
    goal: 'Build a Flutter screen out of widgets and make it rebuild when state changes.',
    material: [
      {
        title: 'A widget describes a piece of the screen',
        body: 'Everything in Flutter is a widget, and a widget is an immutable description of a piece of the screen. A stateless widget is a class with a `build` method and no state of its own. It is rebuilt whenever its parent rebuilds, and it holds nothing that survives.',
        code: 'class Greeting extends StatelessWidget {\n  const Greeting({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const Text("Hello");\n  }\n}'
      },
      {
        title: 'Column, Row and Stack',
        body: 'A column puts its children in a vertical line, a row in a horizontal one, and a stack puts them on top of each other. A column takes all the height it is given unless it is inside something that constrains it, and the two ways to say "take what you need" are `mainAxisSize` and `mainAxisAlignment`.',
        code: 'Column(\n  mainAxisAlignment: MainAxisAlignment.center,\n  crossAxisAlignment: CrossAxisAlignment.start,\n  children: [\n    const Text("Title", style: TextStyle(fontSize: 24)),\n    const SizedBox(height: 8),\n    const Text("Body"),\n  ],\n)'
      },
      {
        title: 'State that survives a rebuild',
        body: 'A stateful widget holds a value that survives the rebuilds. The value lives in the `State` object and is changed with `setState`, which tells the framework that this widget has to be rebuilt. The rule is that a stateful widget is a pair: the widget is the description and the state is the memory.',
        code: 'class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() => _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int count = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return Text("\\(count)");\n  }\n}'
      },
      {
        title: 'Lists build only what is on screen',
        body: 'A `ListView.builder` builds the rows as they scroll into view, so a list of a million items costs about as much as a list of ten. A plain `ListView` with children builds all of them at once, which is fine for a short list and wrong for a long one.',
        code: 'ListView.builder(\n  itemCount: notes.length,\n  itemBuilder: (context, index) {\n    final note = notes[index];\n    return ListTile(\n      title: Text(note.title),\n      onTap: () => open(note),\n    );\n  },\n)'
      },
      {
        title: 'Reading the state from the tree',
        body: 'Flutter keeps its state in a tree above the screen, and a widget reads it with `Provider`, `Bloc` or a plain `InheritedWidget`. The value is read with `context.watch` or `context.select`, and a change rebuilds only what reads it.',
        code: 'final count = context.watch<CounterModel>().count;\nfinal name = context.select<NoteModel, String>((m) => m.title);\n\n// Change it from anywhere that has the model\ncontext.read<CounterModel>().increment();'
      },
      {
        title: 'The navigation routes',
        body: 'Flutter has two navigation libraries in common use. The older Navigator pushes a `Route` onto a stack of pages, and the newer go_router works with named paths. Either way the route is declared once and the screen is built when it is opened.',
        code: '// The Navigator\nNavigator.push(\n  context,\n  MaterialPageRoute(builder: (context) => const DetailScreen()),\n);\n\n// go_router\nGoRouter(\n  routes: [\n    GoRoute(path: "/", builder: (c, s) => const HomeScreen()),\n    GoRoute(path: "/detail/:id", builder: (c, s) => DetailScreen(id: s.pathParameters["id"]!)),\n  ],\n)'
      },
      {
        title: 'Async work and the future builder',
        body: 'A build method may not wait, so anything slow is started and the result arrives later. The older way is a `FutureBuilder`, which takes the future and rebuilds when it finishes. The newer way is a `FutureProvider`, which does the same thing through the state tree.',
        code: 'FutureBuilder<List<Note>>(\n  future: repository.fetch(),\n  builder: (context, snapshot) {\n    if (snapshot.connectionState == ConnectionState.waiting) {\n      return const CircularProgressIndicator();\n    }\n    if (snapshot.hasError) {\n      return Text("Error: ${snapshot.error}");\n    }\n    return ListView(children: snapshot.data!.map((n) => Text(n.title)).toList());\n  },\n)'
      }
    ],
    exam: 'Write a Flutter screen with a column and a list, and hold a counter in state that survives a rebuild.',
    outcome: 'You can build a Flutter screen and make it respond to a change without reloading.'
  },
  'Mobile · Flutter in depth': {
    goal: 'Lay a screen out properly, share state between screens, and keep the widget tree small.',
    material: [
      {
        title: 'Constraints decide the size',
        body: 'A widget is not given a size; it is given constraints, and it decides what size to be within them. An unbounded constraint means "as big as you want", and a widget that tries to be as big as it can inside one will fail. This is why a `Column` inside a scrolling view needs a bounded width, and why a `Row` with a `Text` that has no width needs one.',
        code: '// The width is bounded, so the Column is fine\nSingleChildScrollView(\n  child: Column(children: [Text("a"), Text("b")]),\n)\n\n// The height is unbounded, so the Column is not\nColumn(children: [\n  ListView(),     // error: unbounded height\n])'
      },
      {
        title: 'Flexible and Expanded',
        body: 'A row or column divides the space it has been given among its children. A `Flexible` child may take less than its share, and an `Expanded` child must take all of it, which is the same as `Flexible` with a fit of tight. A `Spacer` is an `Expanded` with no child.',
        code: 'Row(\n  children: [\n    Icon(Icons.home),          // takes what it needs\n    const Spacer(),            // takes the rest\n    Icon(Icons.settings),\n  ],\n)\n\nRow(\n  children: [\n    Expanded(flex: 2, child: Text("Left")),\n    Expanded(flex: 1, child: Text("Right")),\n  ],\n)'
      },
      {
        title: 'The const constructor and the rebuild cost',
        body: 'A widget whose fields are all final can be `const`, and a const widget is created once and reused rather than built again. That matters in a long list: a const row is cheap to rebuild. The other half is `const` on the parent, which lets the framework skip the whole subtree when nothing changed.',
        code: 'class NoteTile extends StatelessWidget {\n  const NoteTile({super.key, required this.title});\n  final String title;\n\n  @override\n  Widget build(BuildContext context) {\n    return ListTile(title: Text(title));   // const Text\n  }\n}\n\nListView.builder(\n  itemCount: notes.length,\n  itemBuilder: (c, i) => NoteTile(title: notes[i].title),  // const\n)'
      },
      {
        title: 'ChangeNotifier, Provider and the scope',
        body: 'The simplest way to share state in Flutter is a `ChangeNotifier`: an object that tells its listeners when it changes. `ChangeNotifierProvider` puts one in the tree, `context.watch` reads it and rebuilds on a change, `context.read` reads it without listening, and `context.select` listens only to part of it.',
        code: 'class CounterModel extends ChangeNotifier {\n  int _count = 0;\n  int get count => _count;\n\n  void increment() {\n    _count++;\n    notifyListeners();\n  }\n}\n\nvoid main() {\n  runApp(ChangeNotifierProvider(\n    create: (_) => CounterModel(),\n    child: const MyApp(),\n  ));\n}'
      },
      {
        title: 'The state in the model, the state in the widget',
        body: 'There are two kinds of state and they are not interchangeable. State that belongs to the screen, like whether a menu is open, stays in the widget. State that belongs to the data, like the list of notes, belongs in the model, so it survives the screen being closed and reopened. Putting data state in a widget is the most common mistake in a Flutter app.',
        code: '// Screen state: it dies with the screen\nbool _isExpanded = false;\n\n// Data state: it lives in the model and is shared\nclass NotesModel extends ChangeNotifier {\n  List<Note> notes = [];\n}'
      },
      {
        title: 'Platform channels',
        body: 'Sometimes there is no Flutter API for what you need, and you have to call the platform. A method channel sends a message across the boundary: Dart calls `invokeMethod` and the native side answers. The names on both sides have to match exactly, and the arguments arrive as a map.',
        code: '// Dart\nconst channel = MethodChannel(\'imon/notes\');\nfinal count = await channel.invokeMethod<int>(\'getNoteCount\');\n\n// Kotlin\nMethodChannel(flutterEngine.dartExecutor.binaryMessenger, "imon/notes")\n  .setMethodCallHandler { call, result ->\n    if (call.method == "getNoteCount") result.success(12)\n    else result.notImplemented()\n  }'
      },
      {
        title: 'The build method has one job',
        body: 'A `build` method should return a widget and nothing else. It runs often — on every frame that needs it — so a heavy calculation inside it makes the app stutter. The fix is to do the work in `initState`, in a `FutureBuilder`, or in a model, and to keep `build` to describing the screen.',
        code: '// Slow: every rebuild does the work\nWidget build(BuildContext context) {\n  final sorted = notes.toList()..sort();   // bad\n  return ListView(children: sorted.map(...).toList());\n}\n\n// Better: the work happens once\nlate List<Note> _sorted;\n\n@override\nvoid initState() {\n  super.initState();\n  _sorted = notes.toList()..sort();\n}'
      }
    ],
    exam: 'Build a row with a fixed icon and a text that takes the rest of the space, and explain why a data list belongs in a model rather than in the widget.',
    outcome: 'You can lay a screen out with constraints, share state between screens and keep the widget tree cheap.'
  },
  'Mobile · React Native': {
    goal: 'Write a React Native screen and see how it differs from a web page.',
    material: [
      {
        title: 'A screen is a component',
        body: 'React Native uses the same component model as the web, but the components are phone widgets rather than HTML elements. A view is the box, a text is the label and an image is the picture.',
        code: 'import React from \'react\';\nimport { View, Text, StyleSheet } from \'react-native\';\n\nexport default function NotesScreen() {\n  return (\n    <View style={styles.screen}>\n      <Text style={styles.title}>Notes</Text>\n      <Text style={styles.body}>Three things to write down</Text>\n    </View>\n  );\n}'
      },
      {
        title: 'Styles are objects, not stylesheets',
        body: 'A style in React Native is a plain JavaScript object with camelCase property names, and it is passed as the style prop. There is no separate stylesheet file, so the styles sit next to the markup they describe.',
        code: 'const styles = StyleSheet.create({\n  screen: { flex: 1, padding: 24, backgroundColor: \'#101418\' },\n  title: { fontSize: 32, fontWeight: \'700\', color: \'#ffffff\' },\n  body: { fontSize: 16, color: \'#9aa4b2\', marginTop: 8 },\n});\n\n// <View style={styles.screen}>'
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
      },
      {
        title: 'Safe areas and the notch',
        body: 'A phone has a notch, a rounded corner and a home indicator, and a screen that ignores them draws underneath. The `SafeArea` component insets its children so they sit inside the usable part of the screen. It is the first thing to reach for when the layout is wrong at the top or the bottom.',
        code: 'import { SafeAreaView, ScrollView } from \'react-native\';\n\n<SafeAreaView style={{ flex: 1 }}>\n  <ScrollView contentContainerStyle={{ padding: 24 }}>\n    <Text style={{ fontSize: 24 }}>Notes</Text>\n  </ScrollView>\n</SafeAreaView>'
      },
      {
        title: 'Lists and the key',
        body: 'A `FlatList` renders a long list by asking for the rows as they scroll into view, and it needs a `keyExtractor` so the framework knows which row is which. A `ScrollView` with a `map` builds every row at once, which is fine for a short list and slow for a long one.',
        code: '<FlatList\n  data={notes}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => (\n    <Pressable onPress={() => open(item)}>\n      <Text style={{ fontSize: 16 }}>{item.title}</Text>\n    </Pressable>\n  )}\n/>'
      },
      {
        title: 'Navigation between screens',
        body: 'React Navigation is the usual choice. A navigator holds the screens, a `Stack.Navigator` pushes them, and `navigation.navigate` goes to one. The route params carry the data, and the screen reads them with `route.params`.',
        code: 'import { createNativeStackNavigator } from \'@react-navigation/native-stack\';\n\nconst Stack = createNativeStackNavigator();\n\n<Stack.Navigator>\n  <Stack.Screen name="Notes" component={NotesScreen} />\n  <Stack.Screen name="Detail" component={DetailScreen} />\n</Stack.Navigator>\n\nnavigation.navigate(\'Detail\', { id: note.id });\nconst { id } = route.params;'
      },
      {
        title: 'The platform split',
        body: 'The platform module tells you which system the app is running on, so a small difference can be handled without two codebases. The file extension decides which file is used: `Button.ios.js` is loaded on iOS and `Button.android.js` on Android.',
        code: 'import { Platform } from \'react-native\';\n\nconst padding = Platform.OS === \'ios\' ? 12 : 8;\nconst styles = StyleSheet.create({\n  screen: { paddingTop: Platform.OS === \'ios\' ? 48 : 24 },\n});\n\n// Button.ios.js and Button.android.js'
      }
    ],
    exam: 'Write a React Native screen with a view, a text and a style object, and hold a value in state.',
    outcome: 'You can write a React Native screen and know how its layout and state differ from the web.'
  },
  'Mobile · React Native in depth': {
    goal: 'Reach the device, keep the data in one place, and know what the platform gives you.',
    material: [
      {
        title: 'The style array and conditional styles',
        body: 'The style prop takes an array, and the later entries win. That is how a style is changed by a condition without building the object again: put the base style first and the changed one second. The `StyleSheet.create` call is still worth it, because it validates the names at build time.',
        code: '<View style={[styles.row, isActive && styles.activeRow]}>\n\nconst styles = StyleSheet.create({\n  row: { flexDirection: \'row\', padding: 12 },\n  activeRow: { backgroundColor: \'#1f2933\' },\n});'
      },
      {
        title: 'Dimensions and the screen changing',
        body: 'The screen size is not known at build time and it changes when the phone is turned. `useWindowDimensions` gives the current size and re-renders the component when it changes, which is the right way to lay out for the screen you have rather than the one you assumed.',
        code: 'import { useWindowDimensions } from \'react-native\';\n\nconst { width, height } = useWindowDimensions();\nconst columns = width > 600 ? 3 : 1;\n\n<View style={{ flexDirection: \'row\', flexWrap: \'wrap\' }}>\n  {items.map(item => (\n    <View style={{ width: width / columns }} key={item.id} />\n  ))}\n</View>'
      },
      {
        title: 'Permissions, and saying why',
        body: 'A permission has to be asked for at the moment it is needed, and the system shows the app\'s own explanation. The library that does this is the permissions module, and the flow is: check whether it is granted, ask if it is not, and handle the answer either way.',
        code: 'import { PermissionsAndroid } from \'react-native\';\n\nconst granted = await PermissionsAndroid.request(\n  PermissionsAndroid.PERMISSIONS.CAMERA,\n  {\n    title: \'Take a photo\',\n    message: \'The camera is used to attach a photo to a note.\',\n    buttonPositive: \'Allow\',\n  },\n);\n\nif (granted === PermissionsAndroid.RESULTS.GRANTED) {\n  openCamera();\n}'
      },
      {
        title: 'Storing data on the device',
        body: 'The device has its own storage, and an app that only keeps its data in memory loses everything when it is closed. The AsyncStorage module is a simple key-value store for small values, and it is asynchronous, so every read is awaited. Anything larger belongs in a real database.',
        code: 'import AsyncStorage from \'@react-native-async-storage/async-storage\';\n\nawait AsyncStorage.setItem(\'token\', token);\nconst token = await AsyncStorage.getItem(\'token\');\nawait AsyncStorage.removeItem(\'token\');'
      },
      {
        title: 'The context, for the data every screen needs',
        body: 'Prop drilling is passing the same data down through every component in between, and it is what happens when there is nowhere else for the data to live. A context holds it once and any screen below can read it. The value has to be held outside the component tree, or every change re-creates it.',
        code: 'const AuthContext = createContext(null);\n\nfunction AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  return (\n    <AuthContext.Provider value={{ user, setUser }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nconst { user } = useContext(AuthContext);'
      },
      {
        title: 'Touching the native side',
        body: 'Most of what a phone can do has a JavaScript API, but not all of it. A native module is written in Swift or Kotlin and reached from JavaScript, and it is what you write when there is no package for what you need. The older bridge is called Turbo Native Modules and the new one is the New Architecture.',
        code: '// The JavaScript side\nimport { NativeModules } from \'react-native\';\nconst { Biometrics } = NativeModules;\n\nconst result = await Biometrics.authenticate();\n\n// The native side, in Swift\n@objc(Biometrics)\nclass Biometrics: NSObject {\n  @objc func authenticate(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) {\n    resolve(true)\n  }\n}'
      },
      {
        title: 'Fetching data and showing three states',
        body: 'A screen that loads something has three states, not one: loading, loaded and failed. Most bugs in a mobile app are a screen that handles only one of them. The rule is to write all three, and to say what the reader can do when it fails.',
        code: 'const [notes, setNotes] = useState([]);\nconst [status, setStatus] = useState(\'loading\');\n\nuseEffect(() => {\n  fetch(\'https://api.example.com/notes\')\n    .then(r => r.json())\n    .then(data => { setNotes(data); setStatus(\'ready\'); })\n    .catch(() => setStatus(\'failed\'));\n}, []);\n\nif (status === \'loading\') return <ActivityIndicator />;\nif (status === \'failed\') return <Text>Could not load. Pull to retry.</Text>;'
      },
      {
        title: 'The bundle and the first load',
        body: 'A phone app is downloaded before it runs, so its size is the first thing a user notices. The bundle holds the JavaScript, the images and the fonts, and it is loaded over the network. Hermes is the JavaScript engine that makes it start faster, and a release build with the resources compressed is smaller than a debug build.',
        code: '# The release build\nnpx react-native build-android --mode=release\nnpx react-native build-ios --mode=Release\n\n# Hermes is on by default in recent versions\n// react-native.config.js\nmodule.exports = { project: { ios: {}, android: {} } };\n\n# What the bundle holds\nnpx react-native bundle --platform android --dev false --entry-file index.js'
      }
    ],
    exam: 'Write a screen that loads a list over the network and shows a loading state, a failed state and the list itself.',
    outcome: 'You can reach the device, keep the data in one place and handle the three states every loading screen has.'
  },
  'Mobile · Layout and devices': {
    goal: 'Make one screen work on a small phone, a big phone and a tablet.',
    material: [
      {
        title: 'The safe area and the insets',
        body: 'A screen has parts the app must not draw under: the notch, the status bar, the home indicator and, on a phone with a keyboard, the keyboard itself. The safe area is the rectangle left over once those are removed. Every toolkit has a way to ask for it, and using it is what stops a title hiding behind the clock.',
        code: '// SwiftUI\n.safeAreaPadding()\n\n// Flutter\nSafeArea(child: ...)\n\n// React Native\nSafeAreaView\n\n// Android\nViewCompat.setOnApplyWindowInsetsListener(view) { v, insets ->\n  val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())\n  v.setPadding(bars.left, bars.top, bars.right, bars.bottom)\n  insets\n}'
      },
      {
        title: 'Points, pixels and density',
        body: 'A phone screen is measured in physical pixels, but the layout is done in points, which are pixels divided by the screen density. A phone with a density of three has three pixels per point. The reason to care is that an image sized in points comes out sharp on one screen and blurry on another, and a font sized in points is legible on both.',
        code: '// Android: dp and sp, not px\nval padding = 16.dp        // density independent pixels\nval textSize = 14.sp       // scaled with the font size setting\n\n// iOS: points\nlabel.font = .systemFont(ofSize: 14)\n\n// React Native: density independent pixels by default\nconst size = 16;'
      },
      {
        title: 'Breakpoints and the adaptable layout',
        body: 'A phone screen is narrow, a tablet is wide, and a layout that assumes one of them looks wrong in the other. The answer is a breakpoint: below a width a list is one column, above it the list sits beside a detail pane. Every toolkit measures the screen and lets the layout change shape.',
        code: '// SwiftUI\n@Environment(\\.horizontalSizeClass) private var sizeClass\n\nif sizeClass == .regular {\n    HStack { list; detail }\n} else {\n    NavigationStack { list }\n}\n\n// Flutter\nfinal width = MediaQuery.of(context).size.width;\nfinal columns = width > 600 ? 2 : 1;\n\n// React Native\nconst { width } = useWindowDimensions();'
      },
      {
        title: 'The keyboard and the scroll view',
        body: 'When the keyboard appears it takes about a third of the screen, and a form whose field is behind the keyboard cannot be filled in. The fix is to scroll the focused field into view, and the framework needs to be told the keyboard is there.',
        code: '// SwiftUI\nScrollView {\n  Form {\n    TextField("Name", text: $name)\n      .scrollDismissesKeyboard(.interactively)\n  }\n}\n\n// React Native\n<KeyboardAvoidingView\n  behavior={Platform.OS === \'ios\' ? \'padding\' : undefined}\n  style={{ flex: 1 }}\n>\n  <ScrollView keyboardShouldPersistTaps="handled" />\n</KeyboardAvoidingView>'
      },
      {
        title: 'Dark mode',
        body: 'A phone follows the system appearance, and an app that only has a light palette looks broken at night. The right answer is not a second set of colours but a palette that has a value for each role in both appearances, so the same code works in both.',
        code: '// SwiftUI\n@Environment(\\.colorScheme) private var scheme\n\nColor.primary\nColor(.systemBackground)\n\n// Flutter\nTheme.of(context).brightness == Brightness.dark\nThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue))\n\n// React Native\nconst scheme = useColorScheme();\nconst background = scheme === \'dark\' ? \'#101418\' : \'#ffffff\';'
      },
      {
        title: 'Accessibility',
        body: 'An app has to work for a reader who cannot see the screen well, cannot hear it, or uses it with one hand. The basics are a label on every control that has no visible text, a large enough tap target, and a font size that follows the reader\'s setting rather than being fixed. The tooling that checks this is on the device, not on a desktop.',
        code: '// SwiftUI\nButton("Add note") { }\n  .accessibilityLabel("Add a note")\n  .accessibilityHint("Opens an empty note")\n\n// Android\nButton(onClick = {}) {\n  Text("Add")\n}.contentDescription = "Add a note"\n\n// React Native\n<Pressable accessibilityLabel="Open the note"\n  accessibilityRole="button">'
      }
    ],
    exam: 'Make a screen that uses the safe area, changes shape on a wide screen, and gives every control an accessibility label.',
    outcome: 'You can make one screen work on a small phone, a big phone and a tablet.'
  },
  'Mobile · Data and the network': {
    goal: 'Get data from a server, store it on the device, and survive a bad connection.',
    material: [
      {
        title: 'The request and the response',
        body: 'A phone app usually asks a server for data. The request has a method, a URL, headers and sometimes a body, and the answer has a status code, headers and a body. The status code is the first thing to check: 200 is fine, 404 means the resource is not there and 500 means the server broke. Checking it is the reader\'s job, not the library\'s.',
        code: '// Swift\nlet (data, response) = try await URLSession.shared.data(from: url)\nguard let http = response as? HTTPURLResponse,\n      (200..<300).contains(http.statusCode) else {\n  throw URLError(.badServerResponse)\n}'
      },
      {
        title: 'The token and the authorisation header',
        body: 'A server that needs to know who is asking takes a token, and the client sends it in the `Authorization` header. The token is obtained once and then kept, and it is what the app does instead of sending the password every time. A token that has expired is a normal condition, and the app has to notice it and get a new one.',
        code: '// The request\nlet request = URLRequest(url: url)\nrequest.setValue("Bearer \\(token)", forHTTPHeaderField: "Authorization")\nrequest.setValue("application/json", forHTTPHeaderField: "Accept")'
      },
      {
        title: 'Decoding the answer',
        body: 'The body of the answer is usually JSON, and the app turns it into values it can use. The model has to match the JSON exactly: a field that is missing, a number where a string was expected, and a date in a format nobody agreed on all fail. The decoder is strict on purpose, because a wrong value that loads is worse than one that fails.',
        code: 'struct Note: Decodable {\n  let id: Int\n  let title: String\n  let createdAt: Date\n}\n\nlet decoder = JSONDecoder()\ndecoder.dateDecodingStrategy = .iso8601\nlet notes = try decoder.decode([Note].self, from: data)'
      },
      {
        title: 'Caching, and what to do offline',
        body: 'A phone is often on a bad connection, so an app that only reads from the network is an app that does not work on the train. The usual pattern is to keep a copy of the data on the device, show that copy straight away, and refresh it from the server in the background. The reader sees something immediately and gets fresh data when the network allows.',
        code: '// The pattern\nfinal class NotesRepository {\n    func load() async throws -> [Note] {\n        let cached = try cache.read()          // shown straight away\n        Task { try? await refresh(cached) }  // refreshed in the background\n        return cached\n    }\n}'
      },
      {
        title: 'Retrying, and giving up well',
        body: 'A network call fails for reasons that pass: a tunnel, a lift, a crowded tower. Retrying a few times with a growing wait between them fixes most of it. What matters more is what the app does when it still fails: it says so plainly, it says what the reader can do, and it does not leave a spinner turning forever.',
        code: 'func fetchWithRetry(_ attempt: Int = 0) async throws -> Data {\n  do {\n    return try await fetch()\n  } catch {\n    guard attempt < 3 else { throw error }\n    let delay = Double(attempt + 1) * 2\n    try await Task.sleep(for: .seconds(delay))\n    return try await fetchWithRetry(attempt + 1)\n  }\n}'
      },
      {
        title: 'Sending data the other way',
        body: 'A phone is a good place to write, so most apps send as well as fetch. A write is a POST, a change is a PUT or a PATCH, and a removal is a DELETE. The body is JSON, and the answer tells you whether it worked. An offline write has to be queued and sent later, which is why the queue is usually part of the repository rather than the screen.',
        code: '// Swift\nvar request = URLRequest(url: url)\nrequest.httpMethod = "POST"\nrequest.httpBody = try JSONEncoder().encode(note)\nrequest.setValue("application/json", forHTTPHeaderField: "Content-Type")\n\nlet (_, response) = try await URLSession.shared.data(for: request)'
      }
    ],
    exam: 'Write the request that loads a list of notes with a token in the header, checks the status code, and decodes the answer.',
    outcome: 'You can get data from a server, keep it on the device and handle a connection that does not work.'
  },
  'Mobile · Testing and release': {
    goal: 'Prove the app works before it ships, and get it into a store.',
    material: [
      {
        title: 'The three kinds of test',
        body: 'A unit test checks one piece of logic on its own, and it is fast and has no device involved. A widget or component test puts the screen in front of you and checks what it draws. An integration or UI test drives the real app on a real device or emulator and checks the whole journey. The order of cost is unit, then widget, then integration, so the bulk of the tests belong at the cheap end.',
        code: '// A unit test, in Xcode\nfunc testTotalIsSumOfLines() {\n    let cart = Cart(items: [Line(price: 5), Line(price: 7)])\n    XCTAssertEqual(cart.total, 12)\n}\n\n// A widget test, in Flutter\ntestWidgets(\'shows the note title\', (tester) async {\n  await tester.pumpWidget(const NotesApp());\n  expect(find.text(\'First note\'), findsOneWidget);\n});'
      },
      {
        title: 'What to test',
        body: 'Test the things that are easy to get wrong and expensive when they break: the money, the dates, the state transitions and the parsing. Testing that a button is a button proves nothing. The rule is that a test should fail when the behaviour is wrong, so a test that cannot fail is a test that has to be deleted.',
        code: '// Worth testing\nfunc testRoundingHalfUp() { XCTAssertEqual(round(2.5), 3) }\nfunc testExpiredTokenIsRejected() { ... }\n\n// Not worth testing\nfunc testButtonHasTitle() { XCTAssertEqual(button.title, "Add") }'
      },
      {
        title: 'The emulator and the real device',
        body: 'The emulator is a computer pretending to be a phone, and it is good for the layout and the logic. It is not good for the camera, the push notifications, the Bluetooth or the performance, because it is not doing the real work. Before a release the app has to be on a real device, because that is where the bugs are that the store reviewers will find.',
        code: '# Android\nflutter devices\nflutter run -d emulator-5554\nflutter run -d <device-id>\n\n# iOS\nxcrun simctl list devices available\nxcrun simctl boot "iPhone 15"\n\n# A real device on the network\nadb devices\nadb install -r app-release.apk'
      },
      {
        title: 'The signing identity',
        body: 'An app is signed with a private key, and the store uses that signature to know the app is really yours and to allow an update later. The key is the most important secret in the project: the one on the machine is the development key and it expires, and the upload key is the one that has to be backed up for years. A lost upload key means a new app in the store under a new name.',
        code: '# Android: the upload key\nkeytool -genkey -v -keystore upload.keystore \\\n  -alias upload -keyalg RSA -keysize 2048 -validity 10000\n\n# Never commit it: keep it out of the repository\n# android/app/build.gradle reads it from the environment'
      },
      {
        title: 'The version and the build number',
        body: 'The version is the number the reader sees and it goes up when the app changes. The build number is a separate counter the store uses to order the uploads, and it has to go up every time even when the version has not. An upload with the same build number as the last one is refused.',
        code: '# Android, in build.gradle\ndefaultConfig {\n    versionCode 42       // the build number, goes up every upload\n    versionName "1.4.0"  // the version the reader sees\n}\n\n# iOS, in project.pbxproj\nCURRENT_PROJECT_VERSION = 42;\nMARKETING_VERSION = 1.4.0;'
      },
      {
        title: 'The store listing',
        body: 'The listing is the shop window: the title, the subtitle, the description, the screenshots, the icon and the privacy note. The screenshots are the whole pitch, and they are taken from the app rather than drawn by hand. The privacy note has to say what data is collected and why, and the store rejects an app that says one thing and does another.',
        code: 'The listing needs:\n  - an icon, 1024 by 1024, no alpha\n  - 5 to 8 screenshots, taken from the app\n  - a description that says what the app does in the first line\n  - the privacy note: what is collected, and whether it is shared\n  - the age rating\n  - the export compliance answer'
      },
      {
        title: 'The release and the rollback',
        body: 'A release is a build, a version and an upload, and the store takes a while to review it. That is why the first release should be small: get the app in, watch what the readers report, and fix the problems. A bad release can be pulled, and a bad update can be stopped before it reaches everybody, which is the reason to keep the version and the build number under control.',
        code: '# Android\ncd android && ./gradlew assembleRelease\ncd app/build/outputs/apk/release/\n\n# iOS\nxcodebuild -scheme Notes -configuration Release \\\n  -archivePath build/Notes.xcarchive\n\n# Stop a rollout that is going wrong\n# The store console lets you halt the phased release'
      }
    ],
    exam: 'Write a unit test for a piece of logic, say what a real device is needed for that the emulator cannot do, and name the two version numbers an upload needs.',
    outcome: 'You can prove an app works before it ships and get it into a store without losing the key that makes it yours.'
  }
};
