/**
 * The Java & Kotlin Lab chapters.
 *
 * The JVM path: Java classes, collections, streams and files, then the
 * Kotlin that replaced half of them. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

/** The course card the catalog shows for this track. */
export const JAVA_COURSE = {
  name: 'The JVM Bench: Java & Kotlin',
  level: 'Beginner to Intermediate',
  hours: 'About 45 hours',
  free: true,
  topics: [
    'Classes, fields and constructors',
    'Control flow and the loop families',
    'Arrays, lists and the collection framework',
    'Methods, overloading and static members',
    'Inheritance, abstraction and interfaces',
    'Exceptions and the try/catch rules',
    'Generics and wildcards',
    'Reading files and working with strings',
    'Streams and the functional style',
    'Kotlin syntax and null safety'
  ],
  outcome: 'Write strongly typed code on the JVM: classes that model the problem, collections that hold the data, and the Kotlin that makes the same job shorter.',
  needs: 'No prior Java experience needed. The JDK is free and the lab tells you exactly where to get it. Every exercise is a small program you can run in the browser.',
  tools: [
    {
      name: 'OpenJDK',
      purpose: 'The Java development kit. It holds the compiler that turns your source into bytecode, the virtual machine that runs it, and the class library you will use every day.',
      download: 'https://openjdk.org/en/download/',
      linkText: 'Free from openjdk.org',
      tutorial: [
        'Download a JDK — version 17 or newer — and install it. Install the JDK, not the JRE: you need the compiler.',
        'Open a terminal and run "java -version". It should print a version number above 17.',
        'Run "javac -version" as well. If that works, the compiler is on your path.',
        'Make a file called Hello.java with a class inside it, then run "javac Hello.java".',
        'Run "java Hello" to execute the class. A class file appears next to the source, and that is what runs.'
      ],
      code: 'java -version      the runtime\njavac -version     the compiler\njavac Hello.java  source -> Hello.class\njava Hello         run the class'
    },
    {
      name: 'Kotlin',
      purpose: 'The language that runs on the JVM and reads like Java with the ceremony taken out. It is the modern Android language and it compiles to the same bytecode Java does.',
      download: 'https://kotlinlang.org/download/',
      linkText: 'Free from kotlinlang.org',
      tutorial: [
        'Download the Kotlin compiler and unpack it, or install it with a package manager.',
        'Open a terminal in the unpacked folder and run "./compile.sh" to see that the compiler works.',
        'Make a file called main.kt with a "fun main() { ... }" inside it.',
        'Run "kotlinc main.kt -include-runtime -d app.jar" to build a jar you can run anywhere.',
        'Run "java -jar app.jar" to execute it.'
      ],
      code: 'kotlinc main.kt -include-runtime -d app.jar\njava -jar app.jar\n\nfun main() {\n    val name = "Imon"\n    println("Hello, $name")\n}'
    },
    {
      name: 'Maven',
      purpose: 'The build tool Java projects use. It fetches the libraries, compiles the source, runs the tests and puts a jar together, all from one file that says what the project needs.',
      download: 'https://maven.apache.org/download.cgi',
      linkText: 'Free from maven.apache.org',
      tutorial: [
        'Install Maven and check it with "mvn -version". It prints the Java version it will use.',
        'Make a folder called src/main/java and put your classes in it, following the package structure.',
        'Write a pom.xml that names the group, the artifact and the version, plus the JUnit dependency.',
        'Run "mvn compile" to build, and "mvn test" to run the tests.',
        'Run "mvn package" to produce a jar in the target folder, and "mvn clean" to throw the build away.'
      ],
      code: '<project>\n  <groupId>com.example</groupId>\n  <artifactId>notes</artifactId>\n  <version>1.0.0</version>\n  <properties>\n    <maven.compiler.source>17</maven.compiler.source>\n  </properties>\n</project>'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const JAVA_CHAPTERS = {
  'Java · Basics': {
    goal: 'Write a Java class and be sure about the types inside it.',
    material: [
      {
        title: 'A class is a file with the same name',
        body: 'Java puts a public class in a file named after it. The class is the blueprint and the objects made from it are the things the program works with.',
        code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello");\n    }\n}\n\n// saved as Main.java, then: javac Main.java && java Main'
      },
      {
        title: 'The eight primitive types',
        body: 'Java has eight primitives: four whole numbers of different sizes, two floating point numbers, a character and a boolean. `int` is the default whole number and `double` the default decimal.',
        code: 'byte    1 byte   -128 to 127\nshort   2 bytes  -32,768 to 32,767\nint     4 bytes  about 2 billion\nlong    8 bytes  about 9 quintillion\nfloat   4 bytes  a decimal\ndouble  8 bytes  a decimal\nchar    2 bytes  one character\nboolean 1 bit    true or false',
        chart: {
          kind: 'bar',
          title: 'The primitive types and their sizes',
          caption: 'The size is fixed for each primitive, which is why an int is the same on every machine.',
          data: [
            { label: 'byte', value: 8, color: '#65b2ff' },
            { label: 'short', value: 16, color: '#95ffa4' },
            { label: 'int', value: 32, color: '#ffb86c' },
            { label: 'long', value: 64, color: '#b9a6ff' },
            { label: 'float', value: 32, color: '#63f2f1' },
            { label: 'double', value: 64, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Declaring variables',
        body: 'A local variable needs its type written out. A `final` variable cannot be assigned again, which is how a constant is made in Java.',
        code: 'int score = 42;\ndouble price = 19.99;\nchar grade = \'A\';\nboolean ready = true;\nString name = "Imon";   // not a primitive\n\nfinal int MAX_SCORES = 100;\nfinal double TAX_RATE = 0.075;'
      },
      {
        title: 'Casting between types',
        body: 'Java will not quietly turn a `double` into an `int`, because it would lose the fraction. You ask for the conversion explicitly, and the cast tells the compiler you meant it.',
        code: 'double price = 19.99;\nint whole = (int) price;        // 19, the fraction is lost\n\nint count = 42;\ndouble exact = (double) count;  // 42.0\n\n// (int) truncates toward zero; (int) -19.99 is -19, not -20'
      },
      {
        title: 'Operators',
        body: 'The arithmetic operators are the ones you already know, with `%` for the remainder. The compound forms combine an operation with an assignment, which is what you write most often.',
        code: 'int a = 17, b = 5;\nint sum = a + b;        // 22\nint rest = a % b;       // 2, the remainder\n\na += 3;                // a = 20\na++;                   // a = 21\n\nboolean ok = a > b && b > 0;   // && is and, || is or, ! is not'
      }
    ],
    exam: 'Write a class with a main method, declare a variable of each type you have used and cast between two of them.',
    outcome: 'You can write a Java class from scratch and know exactly what each type holds.'
  },

  'Java · Control flow': {
    goal: 'Choose between paths with if, else and switch.',
    material: [
      {
        title: 'if, else if, else',
        body: 'A condition is a boolean expression. The block that matches runs and the rest are skipped, and a chain stops at the first match.',
        code: 'int score = 72;\n\nif (score >= 90) {\n    System.out.println("A");\n} else if (score >= 70) {\n    System.out.println("B");\n} else {\n    System.out.println("C");\n}'
      },
      {
        title: 'The comparison operators',
        body: 'Java compares with `==` and `!=`, and orders with `<`, `>`, `<=` and `>=`. The equality operator is different from the assignment operator, and mixing them up is a classic bug.',
        code: 'int a = 5, b = 5;\n\nif (a == b) { }   // true: the values are equal\nif (a = b) { }    // compiles, but assigns b to a — a mistake\n\n// For strings, compare the contents, not the references\nif (name.equals("Imon")) { }'
      },
      {
        title: 'switch',
        body: 'A switch picks one branch by the value of a single expression. Without `break` it falls through to the next case, and the `default` branch handles everything else.',
        code: 'int day = 3;\n\nswitch (day) {\n    case 1:\n        System.out.println("Monday");\n        break;\n    case 2:\n        System.out.println("Tuesday");\n        break;\n    default:\n        System.out.println("Another day");\n}'
      },
      {
        title: 'The switch expression',
        body: 'Since Java 14 a switch can be an expression that produces a value. It still needs `break` unless it is an arrow form, and the arrow form is the one people write now.',
        code: 'int day = 3;\n\nString name = switch (day) {\n    case 1, 7 -> "Weekend start";\n    case 2, 3, 4, 5, 6 -> "Weekday";\n    default -> "Unknown";\n};\n\nSystem.out.println(name);'
      }
    ],
    exam: 'Write an if/else chain and a switch that picks the right branch for a given value.',
    outcome: 'You can make a program take different paths and know which branch runs when.'
  },

  'Java · Loops': {
    goal: 'Repeat work with while, for and the enhanced for.',
    material: [
      {
        title: 'The while loop',
        body: 'A while loop repeats as long as its condition is true. The condition is checked before every pass, so a loop whose condition starts false never runs at all.',
        code: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n    i++;\n}\n\n// The body must change the condition, or it never ends.'
      },
      {
        title: 'The for loop',
        body: 'A for loop keeps the initialisation, the condition and the update in one place, so there is no way to forget the update and hang the program.',
        code: 'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}\n\nfor (int i = 10; i > 0; i -= 2) {\n    System.out.println(i);   // 10, 8, 6, 4, 2\n}'
      },
      {
        title: 'Breaking and continuing',
        body: 'Break leaves the loop entirely. Continue skips to the next pass. Both work on the loop they are written in, and only that one.',
        code: 'for (int i = 0; i < 10; i++) {\n    if (i == 5) continue;   // skip this one\n    if (i == 8) break;      // stop the loop\n    System.out.println(i);\n}'
      },
      {
        title: 'The enhanced for loop',
        body: 'The enhanced for walks an array or a collection without an index. It cannot be used to change the size of the collection while it runs, and it gives you the element rather than its position.',
        code: 'int[] scores = {42, 91, 77};\n\nfor (int score : scores) {\n    System.out.println(score);\n}\n\nString[] names = {"Ada", "Grace"};\nfor (String name : names) {\n    System.out.println(name.toUpperCase());\n}'
      }
    ],
    exam: 'Write a while loop and a for loop that count from one to ten, and say what break and continue do.',
    outcome: 'You can repeat work in Java and control when the repetition stops.'
  },

  'Java · Arrays and lists': {
    goal: 'Hold a fixed number of values and a changing number of values.',
    material: [
      {
        title: 'An array has a fixed size',
        body: 'An array holds values of one type and its length never changes. The size is part of its type, so an array of three ints cannot hold a fourth.',
        code: 'int[] scores = new int[3];\nscores[0] = 42;\nscores[1] = 91;\nscores[2] = 77;\n\nint[] more = {42, 91, 77};\n\nSystem.out.println(scores.length);   // 3\nSystem.out.println(scores[0]);       // 42, and the first index is 0'
      },
      {
        title: 'A list grows',
        body: 'The ArrayList is the list you will use most. It is written as `List<String>` where `String` is the type it holds, and it can be added to after it is made.',
        code: 'import java.util.ArrayList;\nimport java.util.List;\n\nList<String> topics = new ArrayList<>();\ntopics.add("Classes");\ntopics.add("Lists");\n\nSystem.out.println(topics.size());      // 2\nSystem.out.println(topics.get(0));       // Classes\n\ntopics.remove("Lists");\nSystem.out.println(topics.contains("Classes"));   // true'
      },
      {
        title: 'Reading a list',
        body: 'The index goes from zero to size minus one. Reading past the end throws an exception rather than returning something odd, which is why the bounds check is written by hand.',
        code: 'List<String> topics = List.of("Classes", "Lists", "Streams");\n\nfor (int i = 0; i < topics.size(); i++) {\n    System.out.println(i + ": " + topics.get(i));\n}\n\nfor (String topic : topics) {\n    System.out.println(topic);\n}'
      },
      {
        title: 'Arrays are fixed, lists are not',
        body: 'An array is faster and holds primitives directly; a list is easier and holds objects. When the size is known and fixed, an array is the right answer.',
        code: 'int[] fast = {1, 2, 3};        // holds ints, fixed length\nList<Integer> easy = List.of(1, 2, 3); // holds objects, fixed too\nList<Integer> growing = new ArrayList<>(List.of(1, 2, 3));\ngrowing.add(4);                    // now four',
        chart: {
          kind: 'bar',
          title: 'What a fixed size costs',
          caption: 'A fixed array cannot grow, so a new value means a new array and a copy of everything in the old one.',
          data: [
            { label: 'An array of 4', value: 4, color: '#65b2ff' },
            { label: 'An array of 16', value: 16, color: '#95ffa4' },
            { label: 'An array of 64', value: 64, color: '#ffb86c' },
            { label: 'A list of 64', value: 64, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Make an array of three values and read the middle one, then make a list, add to it and walk through it.',
    outcome: 'You can hold a set of values in Java and choose between an array and a list knowingly.'
  },

  'Java · Methods': {
    goal: 'Break a program into named pieces that can be called again.',
    material: [
      {
        title: 'A method has a return type and a body',
        body: 'A method that returns something says so in front of the name, and hands the value back with `return`. A method that returns nothing is written `void` and just ends.',
        code: 'public static int square(int n) {\n    return n * n;\n}\n\npublic static void greet(String name) {\n    System.out.println("Hello, " + name);\n}\n\nint answer = square(7);   // 49'
      },
      {
        title: 'Parameters and arguments',
        body: "A parameter is the name in the declaration and an argument is the value at the call. Java passes arguments by value, so the method gets a copy and the caller's variable is never changed.",
        code: 'static void addTo(int n) {\n    n = n + 1;   // changes the copy only\n}\n\nint score = 10;\naddTo(score);\nSystem.out.println(score);   // still 10'
      },
      {
        title: 'Overloading',
        body: 'Two methods may share a name if their parameter lists differ. The compiler picks the one that matches the arguments, so `add(2, 3)` and `add(2.5, 3.5)` can both exist.',
        code: 'static int add(int a, int b) {\n    return a + b;\n}\n\nstatic double add(double a, double b) {\n    return a + b;\n}\n\nSystem.out.println(add(2, 3));      // 5\nSystem.out.println(add(2.5, 3.5));  // 6.0'
      },
      {
        title: 'Static methods',
        body: 'A static method belongs to the class rather than to an object, so it is called with the class name. It cannot use the fields of an object, because there is no object.',
        code: 'public class Maths {\n    static int square(int n) {\n        return n * n;\n    }\n}\n\nint answer = Maths.square(7);   // 49'
      }
    ],
    exam: 'Write a method that takes two parameters and returns a value, and another that returns nothing.',
    outcome: 'You can split a program into reusable methods and know what each one hands back.'
  },

  'Java · Classes': {
    goal: 'Model a thing with fields, a constructor and behaviour.',
    material: [
      {
        title: 'Fields, constructors and this',
        body: 'A class holds the state of a thing in fields and its behaviour in methods. A constructor sets the fields up when the object is made, and `this` is the object being worked on.',
        code: 'public class Topic {\n    private final String title;\n    private int exercises;\n\n    public Topic(String title) {\n        this.title = title;          // this.title is the field\n        this.exercises = 0;\n    }\n\n    public void addExercise() {\n        this.exercises++;\n    }\n\n    public int getExercises() {\n        return this.exercises;\n    }\n}',
        video: {
          url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8',
          title: 'Object-oriented programming, simplified',
          author: 'Programming with Mosh',
          caption: 'Classes and objects without the ceremony — what a field, a constructor and `this` are for.'
        }
      },
      {
        title: 'Private fields and accessors',
        body: 'Making a field private keeps the object in control of its own state. A getter and a setter are how the outside world reads and changes it, and the setter is where a check belongs.',
        code: 'private int score;\n\npublic int getScore() {\n    return this.score;\n}\n\npublic void setScore(int score) {\n    if (score < 0) {\n        throw new IllegalArgumentException("score cannot be negative");\n    }\n    this.score = score;\n}'
      },
      {
        title: 'Inheritance',
        body: "A class can extend another and inherit its fields and methods. `super` calls the parent's version, which is how a child constructor runs the parent's setup first.",
        code: 'public class Topic extends CourseItem {\n    private final String title;\n\n    public Topic(String title) {\n        super();                       // run the parent constructor\n        this.title = title;\n    }\n\n    @Override\n    public String describe() {\n        return super.describe() + ": " + this.title;\n    }\n}'
      },
      {
        title: 'Abstract classes and interfaces',
        body: 'An abstract class cannot be made into an object, and it may hold abstract methods with no body. An interface is a promise of what a class can do, and a class implements as many as it needs.',
        code: 'public abstract class Shape {\n    public abstract double area();\n\n    public String describe() {\n        return "Area is " + area();\n    }\n}\n\npublic interface Describable {\n    String describe();\n}\n\npublic class Square extends Shape implements Describable {\n    private final double side;\n    public Square(double side) { this.side = side; }\n    @Override public double area() { return side * side; }\n}'
      }
    ],
    exam: 'Write a class with a private field, a constructor, an accessor and an inherited method, and say what an abstract class is for.',
    outcome: 'You can model a thing as a class and reuse the parts several kinds of thing share.'
  },

  'Java · Exceptions': {
    goal: 'Deal with failure in a way the compiler is happy with.',
    material: [
      {
        title: 'An exception is an object',
        body: 'When something goes wrong the JVM throws an object. If nothing catches it, the program stops and prints a stack trace. Catching it lets the program carry on.',
        code: 'public static void main(String[] args) {\n    try {\n        int value = Integer.parseInt("not a number");\n        System.out.println(value);\n    } catch (NumberFormatException error) {\n        System.out.println("That was not a number");\n    }\n}',
        chart: {
          kind: 'bar',
          title: 'The hierarchy of exceptions',
          caption: 'A catch for Exception catches nearly everything; a catch for a specific type catches only what you meant.',
          data: [
            { label: 'Throwable', value: 1, color: '#2a3049' },
            { label: 'Error', value: 1, color: '#f92672' },
            { label: 'Exception', value: 1, color: '#ffb86c' },
            { label: 'RuntimeException', value: 1, color: '#65b2ff' },
            { label: 'IOException', value: 1, color: '#95ffa4' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=GAe5oB742dw',
          title: 'ACID properties in databases',
          author: 'ByteByteGo',
          caption: 'Not about exceptions at all, but the same idea in a different place: a failure has to be a value you can pass around, not a jump out of the function.'
        }
      },
      {
        title: 'Throwing one yourself',
        body: 'A method that cannot do what it was asked says so by throwing. `throws` in the signature tells the caller that it might happen, so the caller has to deal with it.',
        code: 'public static int scoreOf(String[] rows) throws IOException {\n    if (rows.length == 0) {\n        throw new IOException("the file was empty");\n    }\n    return Integer.parseInt(rows[0]);\n}'
      },
      {
        title: 'finally and try-with-resources',
        body: 'A `finally` block runs whether or not the try succeeded. When a try block opens something that has to be closed, try-with-resources closes it for you, even when the code throws.',
        code: 'try (BufferedReader reader = new BufferedReader(new FileReader("scores.txt"))) {\n    String line = reader.readLine();\n    System.out.println(line);\n} catch (IOException error) {\n    System.out.println("could not read the file");\n}\n\n// try {\n//     ...\n// } finally {\n//     System.out.println("always runs");\n// }'
      },
      {
        title: 'Checked and unchecked',
        body: 'A checked exception must be caught or declared. An unchecked one — a RuntimeException such as NullPointerException — is a programming mistake, and the compiler does not force you to handle it.',
        code: 'Checked:    IOException, SQLException — must catch or declare\nUnchecked:  NullPointerException, ArrayIndexOutOfBoundsException\n\npublic static void main(String[] args) throws IOException {\n    // declaring it is handling it\n}'
      }
    ],
    exam: 'Catch an exception that can be thrown, throw one of your own and say what a finally block is for.',
    outcome: 'You can write code that fails safely and tells the person using it what went wrong.'
  },

  'Java · Collections': {
    goal: 'Use the collection framework and the stream that sits on top of it.',
    material: [
      {
        title: 'The interfaces you will use',
        body: 'Java says what a collection is through interfaces. `List` is ordered and can hold duplicates, `Set` holds each thing once, and `Map` holds pairs. You pick the implementation when you make it.',
        code: 'List<String> list = new ArrayList<>();\nSet<String> set = new HashSet<>();\nMap<String, Integer> map = new HashMap<>();\n\nlist.add("a"); list.add("a");   // two copies\nset.add("a"); set.add("a");     // one copy\nmap.put("a", 1);                 // a key and a value',
        chart: {
          kind: 'meters',
          title: 'How the collections compare',
          caption: 'The choice is between the order, the lookup speed and whether duplicates are allowed.',
          data: [
            { label: 'List — order kept', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Set — no duplicates', value: 100, max: 100, color: '#95ffa4' },
            { label: 'Map — lookup by key', value: 100, max: 100, color: '#ffb86c' },
            { label: 'Queue — first in first out', value: 100, max: 100, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Working with a map',
        body: 'A map is looked up by key. Getting a key that is not there returns null, and `getOrDefault` gives you a value to fall back on instead.',
        code: 'Map<String, Integer> scores = new HashMap<>();\nscores.put("Imon", 42);\n\nSystem.out.println(scores.get("Imon"));            // 42\nSystem.out.println(scores.get("Ada"));              // null\nSystem.out.println(scores.getOrDefault("Ada", 0));  // 0\n\nfor (Map.Entry<String, Integer> entry : scores.entrySet()) {\n    System.out.println(entry.getKey() + " -> " + entry.getValue());\n}'
      },
      {
        title: 'The stream pipeline',
        body: 'A stream takes a collection, pushes each element through a series of operations and gives back a result. `filter` keeps some, `map` changes each, and `collect` gathers the answer.',
        code: 'List<String> topics = List.of("Classes", "Lists", "Streams", "Generics");\n\nList<String> long = topics.stream()\n    .filter(t -> t.length() > 6)\n    .map(String::toUpperCase)\n    .sorted()\n    .collect(Collectors.toList());\n\nSystem.out.println(long);   // [GENERICS, STREAMS]'
      },
      {
        title: 'collect into other shapes',
        body: 'The collector decides what comes out. `toList` gives a list, `joining` gives a string, `groupingBy` gives a map, and `counting` gives a number.',
        code: 'import static java.util.stream.Collectors.*;\n\nlong count = topics.stream().filter(t -> t.startsWith("S")).count();\nString joined = topics.stream().collect(joining(", "));\n\nMap<Integer, List<String>> byLength = topics.stream()\n    .collect(groupingBy(String::length));\n\nSystem.out.println(joined);   // Classes, Lists, Streams, Generics'
      }
    ],
    exam: 'Build a list, a set and a map, and write a stream that filters and maps a collection into a new list.',
    outcome: 'You can hold data in the right kind of collection and process it without a loop.'
  },

  'Java · Strings': {
    goal: 'Build and take apart text without wasting time.',
    material: [
      {
        title: 'A String is immutable',
        body: 'A string cannot be changed once it is made. Every method that looks like it changes one actually returns a new one, which is why you have to assign the result.',
        code: 'String name = "imOn";\nname = name.toUpperCase();   // the result must be kept\n\nSystem.out.println(name);   // IMON\n\n// name.toUpperCase(); alone does nothing.'
      },
      {
        title: 'The methods you will use most',
        body: 'Length, trimming, upper and lower case, splitting, replacing and substring cover most of what text needs. Indexing starts at zero and `substring` takes a start and an end, and the end is not included.',
        code: 'String text = "  Classes, Lists, Streams  ";\n\nString clean = text.trim();\nSystem.out.println(clean.length());            // 24\nSystem.out.println(clean.toUpperCase());        // CLASSES, LISTS, STREAMS\nSystem.out.println(clean.substring(0, 7));      // Classes\nSystem.out.println(clean.replace(", ", " | "));  // Classes | Lists | Streams\n\nString[] parts = clean.split(", ");\nSystem.out.println(parts.length);              // 3'
      },
      {
        title: 'The StringBuilder',
        body: 'Joining strings in a loop with `+` makes a new string every time, which is slow. A StringBuilder appends in place and is converted once with `toString`.',
        code: 'StringBuilder sb = new StringBuilder();\nfor (String topic : List.of("Classes", "Lists", "Streams")) {\n    if (sb.length() > 0) sb.append(", ");\n    sb.append(topic);\n}\n\nString result = sb.toString();\nSystem.out.println(result);   // Classes, Lists, Streams'
      },
      {
        title: 'Building with format',
        body: '`String.format` puts values into a pattern, and `formatted` is the newer way to do the same thing. The pattern uses `%s` for text and `%d` for a whole number.',
        code: 'String line = String.format("%s scored %d points", "Imon", 42);\nSystem.out.println(line);   // Imon scored 42 points\n\nString other = "%s scored %d points".formatted("Ada", 91);\nSystem.out.println(other);  // Ada scored 91 points'
      }
    ],
    exam: 'Trim a string, split it on a separator and build a new one in a loop, and say why a StringBuilder is faster.',
    outcome: 'You can work with text in Java and know which way to build it.'
  },

  'Java · Files': {
    goal: 'Read from and write to a file.',
    material: [
      {
        title: 'Reading a file line by line',
        body: 'The Files class reads a whole file into a list of lines with one call, which is the quickest way to get at a small file. For a big one, a BufferedReader walks the file without holding it all in memory.',
        code: 'import java.nio.file.*;\nimport java.util.List;\n\nList<String> lines = Files.readAllLines(Path.of("scores.txt"));\nSystem.out.println(lines.size());\nSystem.out.println(lines.get(0));'
      },
      {
        title: 'Writing a file',
        body: '`Files.write` takes a list of lines and writes them one per line. `Files.writeString` writes a single block of text, which is what you want for a small file.',
        code: 'Files.write(\n    Path.of("scores.txt"),\n    List.of("42", "91", "77")\n);\n\nFiles.writeString(Path.of("summary.txt"), "3 scores written\\n");'
      },
      {
        title: 'Walking a file with a reader',
        body: 'A BufferedReader gives you a line at a time and closes itself at the end of the block. The try-with-resources form is the one to use, because it closes the file even when the code throws.',
        code: 'import java.io.*;\n\ntry (BufferedReader reader = new BufferedReader(new FileReader("scores.txt"))) {\n    String line;\n    while ((line = reader.readLine()) != null) {\n        System.out.println("read: " + line);\n    }\n} catch (IOException error) {\n    System.out.println("could not read the file: " + error.getMessage());\n}'
      },
      {
        title: 'Paths are not strings',
        body: 'A Path object knows how to join names, how to ask for the parent and how to check that a file exists. It also handles the separator, which is different on Windows.',
        code: 'Path path = Path.of("data", "scores.txt");\n\nSystem.out.println(path.getFileName());     // scores.txt\nSystem.out.println(path.getParent());        // data\nSystem.out.println(Files.exists(path));      // true or false\nSystem.out.println(path.resolve("notes.txt"));'
      }
    ],
    exam: 'Read a file into a list of lines and write a list of lines back out, and say why try-with-resources is the right form.',
    outcome: 'You can get text into your program and put text back out again.'
  },

  'Java · Generics': {
    goal: 'Write a method that works for any type, without losing the type.',
    material: [
      {
        title: 'A type parameter',
        body: 'A generic method declares a type parameter with a letter before the return type. Inside the method, `T` stands for whatever type the caller chose, and the compiler substitutes it.',
        code: 'public static <T> T firstOf(List<T> items) {\n    if (items.isEmpty()) {\n        return null;\n    }\n    return items.get(0);\n}\n\nString name = firstOf(List.of("Ada", "Grace"));   // T is String\nInteger n = firstOf(List.of(1, 2, 3));              // T is Integer'
      },
      {
        title: 'Bounded type parameters',
        body: 'A bound says what the type parameter must be able to do. `T extends Comparable<T>` means T has to be comparable with itself, which is what sorting needs.',
        code: 'public static <T extends Comparable<T>> T largest(List<T> items) {\n    T best = items.get(0);\n    for (T item : items) {\n        if (item.compareTo(best) > 0) {\n            best = item;\n        }\n    }\n    return best;\n}\n\nSystem.out.println(largest(List.of(3, 9, 4)));   // 9\nSystem.out.println(largest(List.of("a", "z", "m")));  // z'
      },
      {
        title: 'Wildcards',
        body: 'A wildcard says a type is acceptable without saying exactly which. `? extends Number` accepts a list of numbers or of any subtype, and `? super Integer` accepts a list of integers or of any supertype.',
        code: 'public static double total(List<? extends Number> items) {\n    double sum = 0;\n    for (Number item : items) {\n        sum += item.doubleValue();\n    }\n    return sum;\n}\n\nSystem.out.println(total(List.of(1, 2, 3)));        // 6.0\nSystem.out.println(total(List.of(1.5, 2.5)));      // 4.0\n\npublic static void addInteger(List<? super Integer> target) {\n    target.add(42);\n}'
      },
      {
        title: 'Type erasure',
        body: 'The type information in a generic is checked at compile time and then removed, so a `List<String>` and a `List<Integer>` are the same class at runtime. That is why you cannot ask a generic object what its type is.',
        code: 'List<String> names = new ArrayList<>();\nList<Integer> numbers = new ArrayList<>();\n\nSystem.out.println(names.getClass() == numbers.getClass());   // true\n// names instanceof List<String>   // does not compile'
      }
    ],
    exam: 'Write a generic method that takes a list and returns one element, add a bound to it, and say what a wildcard does.',
    outcome: 'You can write a method that works for many types without giving up the safety the compiler gives you.'
  },

  'Kotlin · Basics': {
    goal: 'Write Kotlin and let the type system carry the null check for you.',
    material: [
      {
        title: 'val and var',
        body: 'Kotlin uses `val` for a value that will not change and `var` for one that will. The type can be left out when the compiler can work it out, which is almost always.',
        code: 'val name: String = "Imon"\nvar score = 42\nscore = score + 1\n\nval topics = listOf("Classes", "Lists")   // List<String>'
      },
      {
        title: 'Null is part of the type',
        body: 'A Kotlin type is nullable or not, and the compiler will not let you touch a nullable value without saying what happens when it is null. That check is the whole reason people move to Kotlin.',
        code: 'val name: String = "Ada"\nval maybe: String? = null\n\nprintln(name.length)        // fine\n// println(maybe.length)     // error: it might be null\n\nprintln(maybe?.length)      // null if maybe is null\nprintln(maybe?.length ?: 0) // a default instead of null\nprintln(maybe!!.length)      // assert: crashes if it is null'
      },
      {
        title: 'Functions',
        body: 'A function names its parameter types and its return type. When the body is one expression, the `return` and the braces can both be left out.',
        code: 'fun greet(name: String, greeting: String = "Hello"): String {\n    return "$greeting, $name!"\n}\n\nfun double(n: Int): Int = n * 2\n\nval a = greet("Imon")\nval b = greet(greeting: "Good morning", name: "Ada")'
      },
      {
        title: 'String templates',
        body: 'A dollar sign puts a value into a string. It replaces the concatenation that Java needs, and it works with any expression inside braces.',
        code: 'val name = "Imon"\nval score = 42\n\nval line = "$name scored $score points"\nval money = "The price is ${19.99 * 2}"'
      },
      {
        title: 'Lists and the standard library',
        body: 'A list holds values in order. The standard library has a function for each thing you want to do to it, and each one takes a lambda that says what to do with each element.',
        code: 'val topics = listOf("Kotlin", "Android", "Compose")\n\nval upper = topics.map { it.uppercase() }\nval long = topics.filter { it.length > 6 }\nval joined = topics.joinToString(", ")\n\nfor ((index, topic) in topics.withIndex()) {\n    println("$index: $topic")\n}'
      }
    ],
    exam: 'Write a Kotlin function with a default parameter, declare a nullable value and handle both cases without crashing.',
    outcome: 'You can write Kotlin and know that the compiler has already checked the null case for you.'
  }
};
