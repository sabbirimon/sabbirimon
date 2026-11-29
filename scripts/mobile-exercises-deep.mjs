/**
 * The extra Mobile Lab exercises.
 *
 * The first Mobile pass had five chapters and thirty-six exercises. The
 * deeper course has ten chapters, and the five new ones need exercises
 * of their own: the Swift concurrency, the Android architecture, the
 * Flutter layout, the React Native depth, and the two chapters that
 * cover the whole app rather than one toolkit.
 *
 * The exercises are written in the language of the chapter, because
 * that is what the learner is reading. The checker reads the
 * language-agnostic rules, so a rule asks for a word or a pattern.
 *
 * Run: node scripts/mobile-exercises-deep.mjs [--dry]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * The exercises to add.
 */
const EXERCISES = [
  /* -- Swift concurrency --------------------------------------------- */
  {
    id: 'mobile-37-swift-async-await',
    chapter: 'Mobile · Swift concurrency',
    language: 'swift',
    xp: 30,
    title: 'Load a list over the network with async and await',
    brief: 'A slow call has to be marked async, and the place where it waits is marked with await. A function that throws may fail, so the call is guarded, and the answer is decoded from JSON into a model that matches it.\n\nWrite an async function that loads a list of notes over the network and decodes them into a Note model.',
    code: 'struct Note: Decodable {\n    let id: Int\n    let title: String\n}\n\nfunc loadNotes(from url: URL) async throws -> [Note] {\n    let (data, response) = try await URLSession.shared.data(from: url)\n    guard let http = response as? HTTPURLResponse,\n          http.statusCode == 200 else {\n        throw URLError(.badServerResponse)\n    }\n    return try JSONDecoder().decode([Note].self, from: data)\n}',
    mustContain: ['async', 'await', 'throws', 'URLSession'],
    mustMatch: ['func\\s+\\w+\\([^)]*\\)\\s*async\\s+throws\\s*->', 'try\\s+await\\s+URLSession', 'JSONDecoder\\(\\)\\.decode'],
    says: {
      'func\\s+\\w+\\([^)]*\\)\\s*async\\s+throws\\s*->': 'an async function that throws',
      'try\\s+await\\s+URLSession': 'the awaited network call',
      'JSONDecoder\\(\\)\\.decode': 'the decode of the answer'
    }
  },
  {
    id: 'mobile-38-swift-actor',
    chapter: 'Mobile · Swift concurrency',
    language: 'swift',
    xp: 30,
    title: 'Guard shared state with an actor',
    brief: 'An actor is a reference type that only one piece of code may touch at a time, so the data inside it cannot be read while it is being changed. Reaching into an actor from outside is always an await, because you have to wait until the actor is free.\n\nWrite an actor that counts how many times it has been called, and use it from outside.',
    code: 'actor Counter {\n    private var value = 0\n\n    func increment() {\n        value += 1\n    }\n\n    func current() -> Int {\n        value\n    }\n}\n\nlet counter = Counter()\nawait counter.increment()\nlet count = await counter.current()',
    mustContain: ['actor', 'await', 'private'],
    mustMatch: ['actor\\s+Counter', 'await\\s+counter\\.increment\\(\\)', 'func\\s+increment\\(\\)'],
    says: {
      'actor\\s+Counter': 'an actor named Counter',
      'await\\s+counter\\.increment\\(\\)': 'the awaited call into the actor',
      'func\\s+increment\\(\\)': 'the method that changes the count'
    }
  },
  {
    id: 'mobile-39-swift-task-group',
    chapter: 'Mobile · Swift concurrency',
    language: 'swift',
    xp: 35,
    title: 'Run two slow calls at the same time',
    brief: 'When two slow things are independent, waiting for them one after the other is wasted time. The async let form starts both at once and waits for both together. A task group is the general form and collects the results as they arrive.\n\nWrite the code that loads a user and their posts at the same time.',
    code: 'async let user = fetchUser()\nasync let posts = fetchPosts()\n\nlet (loadedUser, loadedPosts) = await (user, posts)\n\nprint(loadedUser.name)\nprint(loadedPosts.count)',
    mustContain: ['async let', 'await'],
    mustMatch: ['async\\s+let\\s+\\w+\\s*=\\s*fetch\\w+\\(\\)', 'await\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)'],
    says: {
      'async\\s+let\\s+\\w+\\s*=\\s*fetch\\w+\\(\\)': 'an async let that starts the call',
      'await\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)': 'the await of both results together'
    }
  },

  /* -- the Android architecture -------------------------------------- */
  {
    id: 'mobile-40-android-view-model',
    chapter: 'Mobile · Android architecture',
    language: 'kotlin',
    xp: 30,
    title: 'Hold the data in a view model, not in the screen',
    brief: 'A composable is a function of its state and the framework may call it again at any time, so it must not fetch the data itself. A view model outlives the screen and holds the state as a StateFlow, which the screen collects and redraws when the value changes.\n\nWrite a view model that loads a list of notes into a StateFlow, and the screen that collects it.',
    code: 'class NotesViewModel : ViewModel() {\n    private val _notes = MutableStateFlow<List<Note>>(emptyList())\n    val notes: StateFlow<List<Note>> = _notes.asStateFlow()\n\n    fun load() {\n        viewModelScope.launch {\n            _notes.value = repository.fetch()\n        }\n    }\n}\n\n@Composable\nfun NotesScreen(viewModel: NotesViewModel = viewModel()) {\n    val notes by viewModel.notes.collectAsState()\n    LazyColumn {\n        items(notes) { note -> Text(note.title) }\n    }\n}',
    mustContain: ['StateFlow', 'MutableStateFlow', 'viewModelScope', 'collectAsState'],
    mustMatch: ['class\\s+NotesViewModel\\s*:\\s*ViewModel\\(\\)', '_notes\\.value\\s*=\\s*repository\\.fetch\\(\\)', 'val\\s+notes\\s+by\\s+viewModel\\.notes\\.collectAsState\\(\\)'],
    says: {
      'class\\s+NotesViewModel\\s*:\\s*ViewModel\\(\\)': 'a view model class',
      '_notes\\.value\\s*=\\s*repository\\.fetch\\(\\)': 'the load that sets the state',
      'val\\s+notes\\s+by\\s+viewModel\\.notes\\.collectAsState\\(\\)': 'the screen collecting the state'
    }
  },
  {
    id: 'mobile-41-android-repository',
    chapter: 'Mobile · Android architecture',
    language: 'kotlin',
    xp: 30,
    title: 'Put the data behind a repository interface',
    brief: 'A repository is the boundary between the app and where the data comes from. The screen and the view model talk to the repository, and the repository decides whether that is a network call, a database or a fake list for the tests. This is the seam that makes the app testable without a server.\n\nWrite the repository interface, the network implementation and the fake the test uses.',
    code: 'interface NotesRepository {\n    suspend fun fetch(): List<Note>\n}\n\nclass NetworkNotesRepository(private val api: NotesApi) : NotesRepository {\n    override suspend fun fetch(): List<Note> = api.getNotes()\n}\n\nclass FakeNotesRepository : NotesRepository {\n    override suspend fun fetch() = listOf(Note(1, "test"))\n}',
    mustContain: ['interface', 'suspend', 'override'],
    mustMatch: ['interface\\s+NotesRepository', 'suspend\\s+fun\\s+fetch\\(\\)', 'override\\s+suspend\\s+fun\\s+fetch\\(\\)'],
    says: {
      'interface\\s+NotesRepository': 'the repository interface',
      'suspend\\s+fun\\s+fetch\\(\\)': 'the suspend function that fetches',
      'override\\s+suspend\\s+fun\\s+fetch\\(\\)': 'an implementation of it'
    }
  },
  {
    id: 'mobile-42-android-navigation',
    chapter: 'Mobile · Android architecture',
    language: 'kotlin',
    xp: 30,
    title: 'Move between screens with the navigation library',
    brief: 'The navigation library holds the route stack. A route is a string, a destination is a composable, and a NavHost holds them all. The back stack is the list of screens behind the current one, and it is what the system back button pops.\n\nWrite the NavHost with two destinations, one of which takes an argument in its route.',
    code: 'NavHost(navController, startDestination = "notes") {\n    composable("notes") {\n        NotesScreen(onOpen = { navController.navigate("detail/$it") })\n    }\n    composable("detail/{id}") { entry ->\n        DetailScreen(id = entry.arguments?.getString("id").orEmpty())\n    }\n}',
    mustContain: ['NavHost', 'composable', 'startDestination'],
    mustMatch: ['NavHost\\(navController,\\s*startDestination\\s*=\\s*"[^"]+"', 'composable\\("detail/\\{id\\}"\\)'],
    says: {
      'NavHost\\(navController,\\s*startDestination\\s*=\\s*"[^"]+"': 'the NavHost with its first screen',
      'composable\\("detail/\\{id\\}"\\)': 'a destination whose route takes an argument'
    }
  },

  /* -- the Flutter depth --------------------------------------------- */
  {
    id: 'mobile-43-flutter-constraints',
    chapter: 'Mobile · Flutter in depth',
    language: 'dart',
    xp: 30,
    title: 'Lay out a row with a spacer and an expanded child',
    brief: 'A row divides the space it is given among its children. A Flexible child may take less than its share, an Expanded child must take all of it, and a Spacer is an Expanded with no child. The flex number is the share, so flex 2 and flex 1 gives two to one.\n\nWrite a row with an icon, a spacer and a text, and a second row with two expanded children in the ratio two to one.',
    code: 'Row(\n  children: [\n    const Icon(Icons.home),\n    const Spacer(),\n    Text("Notes"),\n  ],\n)\n\nRow(\n  children: [\n    Expanded(flex: 2, child: Text("Left")),\n    Expanded(flex: 1, child: Text("Right")),\n  ],\n)',
    mustContain: ['Row', 'Spacer', 'Expanded'],
    mustMatch: ['Expanded\\(flex:\\s*2', 'Expanded\\(flex:\\s*1', 'const\\s+Spacer\\(\\)'],
    says: {
      'Expanded\\(flex:\\s*2': 'an expanded child with a flex of two',
      'Expanded\\(flex:\\s*1': 'an expanded child with a flex of one',
      'const\\s+Spacer\\(\\)': 'a spacer'
    }
  },
  {
    id: 'mobile-44-flutter-changenotifier',
    chapter: 'Mobile · Flutter in depth',
    language: 'dart',
    xp: 30,
    title: 'Share a model with ChangeNotifier',
    brief: 'A ChangeNotifier is an object that tells its listeners when it changes. The provider puts one in the tree, watch reads it and rebuilds on a change, read reads it without listening, and select listens only to part of it. The changeable field is private and the getter is what everyone else sees.\n\nWrite the model, the provider that puts it in the tree, and the widget that watches it.',
    code: 'class CounterModel extends ChangeNotifier {\n  int _count = 0;\n  int get count => _count;\n\n  void increment() {\n    _count++;\n    notifyListeners();\n  }\n}\n\nvoid main() {\n  runApp(ChangeNotifierProvider(\n    create: (_) => CounterModel(),\n    child: const MyApp(),\n  ));\n}\n\nfinal count = context.watch<CounterModel>().count;',
    mustContain: ['ChangeNotifier', 'notifyListeners', 'context.watch', 'ChangeNotifierProvider'],
    mustMatch: ['class\\s+CounterModel\\s+extends\\s+ChangeNotifier', 'notifyListeners\\(\\)', 'context\\.watch<CounterModel>\\(\\)'],
    says: {
      'class\\s+CounterModel\\s+extends\\s+ChangeNotifier': 'the model that notifies',
      'notifyListeners\\(\\)': 'the call that announces the change',
      'context\\.watch<CounterModel>\\(\\)': 'the read that watches for changes'
    }
  },
  {
    id: 'mobile-45-flutter-const-widget',
    chapter: 'Mobile · Flutter in depth',
    language: 'dart',
    xp: 25,
    title: 'Make a widget that is cheap to rebuild',
    brief: 'A widget whose fields are all final can be const, and a const widget is created once and reused rather than built again. That matters in a long list, where every row is rebuilt as the list scrolls.\n\nWrite a stateless widget with a const constructor and a const field, and use it in a list builder.',
    code: 'class NoteTile extends StatelessWidget {\n  const NoteTile({super.key, required this.title});\n  final String title;\n\n  @override\n  Widget build(BuildContext context) {\n    return ListTile(title: Text(title));\n  }\n}\n\nListView.builder(\n  itemCount: notes.length,\n  itemBuilder: (c, i) => NoteTile(title: notes[i].title),\n)',
    mustContain: ['const', 'StatelessWidget', 'final'],
    mustMatch: ['const\\s+NoteTile\\(\\{super\\.key', 'final\\s+String\\s+title', 'ListView\\.builder'],
    says: {
      'const\\s+NoteTile\\(\\{super\\.key': 'a const constructor',
      'final\\s+String\\s+title': 'a final field',
      'ListView\\.builder': 'the list builder that reuses the rows'
    }
  },

  /* -- the React Native depth ----------------------------------------- */
  {
    id: 'mobile-46-react-native-loading-states',
    chapter: 'Mobile · React Native in depth',
    language: 'react',
    xp: 30,
    title: 'Handle the three states of a loading screen',
    brief: 'A screen that loads something has three states, not one: loading, loaded and failed. Most bugs in a mobile app are a screen that handles only one of them. The rule is to write all three, and to say what the reader can do when it fails.\n\nWrite a screen that loads a list over the network and shows a loading state, a failed state and the list itself.',
    code: 'const [notes, setNotes] = useState([]);\nconst [status, setStatus] = useState(\'loading\');\n\nuseEffect(() => {\n  fetch(\'https://api.example.com/notes\')\n    .then(r => r.json())\n    .then(data => { setNotes(data); setStatus(\'ready\'); })\n    .catch(() => setStatus(\'failed\'));\n}, []);\n\nif (status === \'loading\') return <ActivityIndicator />;\nif (status === \'failed\') return <Text>Could not load. Pull to retry.</Text>;',
    mustContain: ['useState', 'useEffect', 'fetch', 'catch'],
    mustMatch: ['useEffect\\(\\(\\)\\s*=>\\s*\\{', 'fetch\\(', '\\.catch\\(', 'ActivityIndicator'],
    says: {
      'useEffect\\(\\(\\)\\s*=>\\s*\\{': 'the effect that starts the fetch',
      'fetch\\(': 'the network call',
      '\\.catch\\(': 'the failure path',
      'ActivityIndicator': 'the loading state'
    }
  },
  {
    id: 'mobile-47-react-native-permissions',
    chapter: 'Mobile · React Native in depth',
    language: 'react',
    xp: 30,
    title: 'Ask for a permission and say why',
    brief: 'A permission has to be asked for at the moment it is needed, and the system shows the app its own explanation. The flow is: check whether it is granted, ask if it is not, and handle the answer either way.\n\nWrite the code that asks for the camera permission with an explanation, and only opens the camera when it was granted.',
    code: 'import { PermissionsAndroid } from \'react-native\';\n\nconst granted = await PermissionsAndroid.request(\n  PermissionsAndroid.PERMISSIONS.CAMERA,\n  {\n    title: \'Take a photo\',\n    message: \'The camera is used to attach a photo to a note.\',\n    buttonPositive: \'Allow\',\n  },\n);\n\nif (granted === PermissionsAndroid.RESULTS.GRANTED) {\n  openCamera();\n}',
    mustContain: ['PermissionsAndroid', 'request', 'PERMISSIONS.CAMERA'],
    mustMatch: ['PermissionsAndroid\\.request\\(', 'PermissionsAndroid\\.PERMISSIONS\\.CAMERA', 'granted\\s*===\\s*PermissionsAndroid\\.RESULTS\\.GRANTED'],
    says: {
      'PermissionsAndroid\\.request\\(': 'the request for the permission',
      'PermissionsAndroid\\.PERMISSIONS\\.CAMERA': 'the camera permission',
      'granted\\s*===\\s*PermissionsAndroid\\.RESULTS\\.GRANTED': 'the check on the answer'
    }
  },
  {
    id: 'mobile-48-react-native-dimensions',
    chapter: 'Mobile · React Native in depth',
    language: 'react',
    xp: 25,
    title: 'Change the layout with the screen width',
    brief: 'The screen size is not known at build time and it changes when the phone is turned. The useWindowDimensions hook gives the current size and re-renders the component when it changes, which is the right way to lay out for the screen you have rather than the one you assumed.\n\nWrite a layout that lays out one column on a narrow screen and three on a wide one.',
    code: 'import { useWindowDimensions } from \'react-native\';\n\nconst { width } = useWindowDimensions();\nconst columns = width > 600 ? 3 : 1;\n\n<View style={{ flexDirection: \'row\', flexWrap: \'wrap\' }}>\n  {items.map(item => (\n    <View style={{ width: width / columns }} key={item.id} />\n  ))}\n</View>',
    mustContain: ['useWindowDimensions', 'width'],
    mustMatch: ['useWindowDimensions\\(\\)', 'const\\s+\\{\\s*width\\s*\\}\\s*=\\s*useWindowDimensions', 'flexWrap'],
    says: {
      'useWindowDimensions\\(\\)': 'the hook that reads the size',
      'const\\s+\\{\\s*width\\s*\\}\\s*=\\s*useWindowDimensions': 'taking the width from it',
      'flexWrap': 'the wrapping that lets the columns sit side by side'
    }
  },

  /* -- the layout and device chapter ---------------------------------- */
  {
    id: 'mobile-49-safe-area',
    chapter: 'Mobile · Layout and devices',
    language: 'swift',
    xp: 25,
    title: 'Keep the content inside the safe area',
    brief: 'A screen has parts the app must not draw under: the notch, the status bar and the home indicator. The safe area is the rectangle left over once those are removed, and every toolkit has a way to ask for it. A title that hides behind the clock is the symptom of ignoring it.\n\nWrite the SwiftUI view that insets its content, and the Flutter widget that does the same.',
    code: '// SwiftUI\nVStack {\n  Text("Notes")\n}\n.safeAreaPadding()\n\n// Flutter\nSafeArea(\n  child: Column(children: [Text("Notes")]),\n)',
    mustContain: ['safeAreaPadding', 'SafeArea'],
    mustMatch: ['safeAreaPadding\\(\\)', 'SafeArea\\('],
    says: {
      'safeAreaPadding\\(\\)': 'the SwiftUI modifier that insets the content',
      'SafeArea\\(': 'the Flutter widget that insets the content'
    }
  },
  {
    id: 'mobile-50-accessibility-label',
    chapter: 'Mobile · Layout and devices',
    language: 'react',
    xp: 25,
    title: 'Label every control for a screen reader',
    brief: 'An app has to work for a reader who cannot see the screen well. The basics are a label on every control that has no visible text, a large enough tap target, and a font size that follows the reader setting. A Pressable that has no text needs an accessibility label or a screen reader says nothing.\n\nWrite a pressable icon button with an accessibility label and a role.',
    code: '<Pressable\n  accessibilityRole="button"\n  accessibilityLabel="Add a note"\n  accessibilityHint="Opens an empty note"\n  onPress={addNote}\n>\n  <Text style={{ fontSize: 24 }}>+</Text>\n</Pressable>',
    mustContain: ['accessibilityLabel', 'accessibilityRole', 'Pressable'],
    mustMatch: ['accessibilityRole="button"', 'accessibilityLabel="[^"]+"', 'onPress'],
    says: {
      'accessibilityRole="button"': 'the role that says it is a button',
      'accessibilityLabel="[^"]+"': 'the label a screen reader reads',
      'onPress': 'the handler'
    }
  },

  /* -- the data and network chapter ----------------------------------- */
  {
    id: 'mobile-51-network-request-with-token',
    chapter: 'Mobile · Data and the network',
    language: 'swift',
    xp: 30,
    title: 'Send the token and check the answer',
    brief: 'A server that needs to know who is asking takes a token, and the client sends it in the Authorization header. The status code is the first thing to check, because a 404 and a 500 are both failures and the library does not throw for either.\n\nWrite the request that loads a list with the token in the header and checks the status code.',
    code: 'let request = URLRequest(url: url)\nrequest.setValue("Bearer \\(token)", forHTTPHeaderField: "Authorization")\nrequest.setValue("application/json", forHTTPHeaderField: "Accept")\n\nlet (data, response) = try await URLSession.shared.data(for: request)\nguard let http = response as? HTTPURLResponse,\n      (200..<300).contains(http.statusCode) else {\n  throw URLError(.badServerResponse)\n}\nlet notes = try JSONDecoder().decode([Note].self, from: data)',
    mustContain: ['URLRequest', 'Authorization', 'HTTPURLResponse', 'JSONDecoder'],
    mustMatch: ['request\\.setValue\\(\\s*"Bearer', 'forHTTPHeaderField:\\s*"Authorization"', 'guard\\s+let\\s+http\\s*=\\s*response\\s+as\\s*\\?\\s*HTTPURLResponse', 'JSONDecoder\\(\\)\\.decode'],
    says: {
      'request\\.setValue\\(\\s*"Bearer': 'the bearer token in the header',
      'forHTTPHeaderField:\\s*"Authorization"': 'the authorization header',
      'guard\\s+let\\s+http\\s*=\\s*response\\s+as\\s*\\?\\s*HTTPURLResponse': 'the check on the status code',
      'JSONDecoder\\(\\)\\.decode': 'the decode of the answer'
    }
  },
  {
    id: 'mobile-52-retry-with-backoff',
    chapter: 'Mobile · Data and the network',
    language: 'kotlin',
    xp: 35,
    title: 'Retry a call that failed on a bad connection',
    brief: 'A network call fails for reasons that pass: a tunnel, a lift, a crowded tower. Retrying a few times with a growing wait between them fixes most of it. The recursive form is the one that reads best, because the attempt number is the argument that changes.\n\nWrite the retry function that tries three times and waits longer each time.',
    code: 'suspend fun fetchWithRetry(attempt: Int = 0): String {\n    return try {\n        fetch()\n    } catch (e: Exception) {\n        if (attempt >= 3) throw e\n        delay((attempt + 1) * 2000L)\n        fetchWithRetry(attempt + 1)\n    }\n}',
    mustContain: ['suspend', 'try', 'catch', 'delay'],
    mustMatch: ['suspend\\s+fun\\s+fetchWithRetry', 'catch\\s*\\(', 'delay\\(', 'attempt\\s*>=\\s*3'],
    says: {
      'suspend\\s+fun\\s+fetchWithRetry': 'the suspend retry function',
      'catch\\s*\\(': 'the failure path',
      'delay\\(': 'the wait between the attempts',
      'attempt\\s*>=\\s*3': 'the limit on the attempts'
    }
  },

  /* -- the testing and release chapter --------------------------------- */
  {
    id: 'mobile-53-unit-test',
    chapter: 'Mobile · Testing and release',
    language: 'swift',
    xp: 25,
    title: 'Write a unit test for the logic that matters',
    brief: 'A unit test checks one piece of logic on its own. Test the things that are easy to get wrong and expensive when they break: the money, the dates, the state transitions and the parsing. A test that cannot fail is a test that has to be deleted.\n\nWrite the unit test for a function that totals the lines of a cart.',
    code: 'func testTotalIsSumOfLines() {\n    let cart = Cart(items: [Line(price: 5), Line(price: 7)])\n    XCTAssertEqual(cart.total, 12)\n}\n\nfunc testEmptyCartTotalsZero() {\n    XCTAssertEqual(Cart(items: []).total, 0)\n}',
    mustContain: ['func', 'XCTAssertEqual'],
    mustMatch: ['func\\s+test\\w+\\(\\)\\s*\\{', 'XCTAssertEqual\\('],
    says: {
      'func\\s+test\\w+\\(\\)\\s*\\{': 'a test function',
      'XCTAssertEqual\\(': 'the assertion'
    }
  },
  {
    id: 'mobile-54-version-numbers',
    chapter: 'Mobile · Testing and release',
    language: 'kotlin',
    xp: 25,
    title: 'Set the version and the build number',
    brief: 'The version is the number the reader sees and it goes up when the app changes. The build number is a separate counter the store uses to order the uploads, and it has to go up every time even when the version has not. An upload with the same build number as the last one is refused.\n\nWrite the Gradle configuration that sets both, with the build number ahead of the version.',
    code: 'defaultConfig {\n    applicationId "com.example.notes"\n    versionCode 42       // the build number, goes up every upload\n    versionName "1.4.0"  // the version the reader sees\n}',
    mustContain: ['versionCode', 'versionName', 'defaultConfig'],
    mustMatch: ['versionCode\\s+\\d+', 'versionName\\s+"[^"]+"', 'defaultConfig\\s*\\{'],
    says: {
      'versionCode\\s+\\d+': 'the build number',
      'versionName\\s+"[^"]+"': 'the version the reader sees',
      'defaultConfig\\s*\\{': 'the block the two live in'
    }
  },
  {
    id: 'mobile-55-upload-key',
    chapter: 'Mobile · Testing and release',
    language: 'bash',
    xp: 30,
    title: 'Make the upload key and keep it out of the repository',
    brief: 'An app is signed with a private key, and the store uses that signature to know the app is really yours. The upload key is the one that has to be backed up for years, and a lost upload key means a new app in the store under a new name. It must never be committed.\n\nWrite the command that makes the upload keystore, and the line that keeps it out of the repository.',
    code: 'keytool -genkey -v -keystore upload.keystore \\\n  -alias upload -keyalg RSA -keysize 2048 -validity 10000\n\n# .gitignore\n*.keystore\n*.jks',
    mustContain: ['keytool', 'keystore', 'alias'],
    mustMatch: ['keytool\\s+-genkey', '-keystore\\s+\\S+\\.keystore', '-alias\\s+\\S+'],
    says: {
      'keytool\\s+-genkey': 'the command that makes the key',
      '-keystore\\s+\\S+\\.keystore': 'the keystore file it writes',
      '-alias\\s+\\S+': 'the alias inside it'
    }
  }
];

/**
 * Build the exercise record the curriculum reads.
 */
function toEntry(spec) {
  const starter = `# ${spec.title}\n# Write the commands that complete this lab.\n\n`;
  const entry = {
    id: spec.id,
    language: spec.language,
    chapter: spec.chapter,
    xp: spec.xp,
    brief: spec.brief,
    starter: { html: '', css: '', js: starter },
    mustContain: spec.mustContain,
    mustMatch: spec.mustMatch,
    origin: 'Written for the Phone Bench course',
    source: 'imon-mobile#course-exercises',
    says: spec.says,
    title: spec.title
  };
  entry.solution = spec.code;
  return entry;
}

const dry = process.argv.includes('--dry');
const file = path.join(docs, 'data', 'lab-track-mobile.json');
const payload = JSON.parse(fs.readFileSync(file, 'utf8'));

const known = new Set(payload.exercises.map(exercise => exercise.id));
const added = [];

for (const spec of EXERCISES) {
  if (known.has(spec.id)) {
    console.log(`skipped ${spec.id} (already there)`);
    continue;
  }
  added.push(toEntry(spec));
}

if (!dry && added.length) {
  payload.exercises = [...payload.exercises, ...added];
  fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}

console.log(`${dry ? 'would add' : 'added'} ${added.length} exercises`);
for (const entry of added) console.log(`  ${entry.chapter} :: ${entry.id}`);
