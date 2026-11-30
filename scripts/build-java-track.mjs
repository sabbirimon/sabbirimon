/**
 * The Java and Kotlin track.
 *
 * The exercises follow the w3schools Java topic list, and the last
 * chapter covers Kotlin because it replaced half of the Java the
 * learner would otherwise have to write.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'java';
const C = 'Java · ';

const exercises = [
  exercise({
    id: 'java-01-hello-world', title: 'Write the first class', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Every Java program has a class and a `main` method that starts it. Write a class called `Main` with a `public static void main` method that prints "Hello World".',
    solution: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World\");\n    }\n}",
    words: ['class', 'Main', 'main', 'public', 'static', 'void', 'System.out.println'],
    shapes: ["\\bclass\\s+Main\\b","public\\s+static\\s+void\\s+main\\s*\\(","System\\.out\\.println\\s*\\(\\s*\"Hello World\"\\s*\\)"]
  }),
  exercise({
    id: 'java-02-variables', title: 'Declare variables', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A variable is declared with its type and its name. Declare an `int` named `age` holding 30 and a `String` named `name` holding "Sara".',
    solution: "public class Main {\n    public static void main(String[] args) {\n        int age = 30;\n        String name = \"Sara\";\n        System.out.println(name + \" is \" + age);\n    }\n}",
    words: ['int', 'age', 'String', 'name'], shapes: ['int\\s+age\\s*=\\s*30', 'String\\s+name\\s*=']
  }),
  exercise({
    id: 'java-03-constants', title: 'Declare a constant', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A constant is declared `final` and is written in capitals. Declare a `final` `int` named `MAX` holding 100.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        final int MAX = 100;\n        System.out.println(MAX);\n    }\n}",
    words: ['final', 'MAX', 'int'], shapes: ['final\\s+int\\s+MAX\\s*=\\s*100']
  }),
  exercise({
    id: 'java-04-primitive-types', title: 'Use the primitive types', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Java has small primitive types as well as the big `int`. Declare a `byte` named `b` holding 7 and a `double` named `d` holding 2.5.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        byte b = 7;\n        double d = 2.5;\n        System.out.println(b + \" \" + d);\n    }\n}",
    words: ['byte', 'b', 'double', 'd'], shapes: ['byte\\s+b\\s*=\\s*7', 'double\\s+d\\s*=\\s*2\\.5']
  }),
  exercise({
    id: 'java-05-type-casting', title: 'Cast between types', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A cast changes a value from one type to another. Write a `double` named `price` holding 19.99 and cast it into an `int` named `whole`.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        double price = 19.99;\n        int whole = (int) price;\n        System.out.println(whole);\n    }\n}",
    words: ['double', 'price', 'int', 'whole'], shapes: ['\\(int\\)\\s*price']
  }),
  exercise({
    id: 'java-06-if-statement', title: 'Branch on a condition', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'An `if` statement runs its block only when the condition holds. Write an `if` that checks whether an `int` named `score` is at least 50 and prints "Pass" when it is.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        int score = 50;\n        if (score >= 50) {\n            System.out.println(\"Pass\");\n        }\n    }\n}",
    words: ['if', 'score', 'Pass'], shapes: ["if\\s*\\(\\s*score\\s*>=\\s*50\\s*\\)","System\\.out\\.println\\s*\\(\\s*\"Pass\"\\s*\\)"]
  }),
  exercise({
    id: 'java-07-else-branch', title: 'Add the other branch', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'An `else` runs when the `if` condition does not hold. Write an `if` that prints "Pass" when `score` is at least 50 and an `else` that prints "Fail".',
    solution: "public class Main {\n    public static void main(String[] args) {\n        int score = 49;\n        if (score >= 50) {\n            System.out.println(\"Pass\");\n        } else {\n            System.out.println(\"Fail\");\n        }\n    }\n}",
    words: ['if', 'else', 'Fail'], shapes: ['else\\s*\\{']
  }),
  exercise({
    id: 'java-08-switch', title: 'Choose with a switch', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'A `switch` sends one value down to a matching `case`. Write a `switch` on an `int` named `day` with a `case 1` that prints "Monday" and a `default` that prints "Unknown".',
    solution: "public class Main {\n    public static void main(String[] args) {\n        int day = 1;\n        switch (day) {\n            case 1 -> System.out.println(\"Monday\");\n            default -> System.out.println(\"Unknown\");\n        }\n    }\n}",
    words: ['switch', 'case', 'default'], shapes: ['switch\\s*\\(']
  }),
  exercise({
    id: 'java-09-while-loop', title: 'Repeat with a while loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `while` loop runs as long as its condition holds. Write a `while` loop that counts an `int` named `i` from 1 up to 5.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        int i = 1;\n        while (i <= 5) {\n            System.out.println(i);\n            i++;\n        }\n    }\n}",
    words: ['while', 'i'], shapes: ['while\\s*\\(']
  }),
  exercise({
    id: 'java-10-for-loop', title: 'Repeat with a for loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `for` loop has the start, the condition and the step together. Write a `for` loop that prints the numbers from 1 to 5.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}",
    words: ['for'], shapes: ['for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1']
  }),
  exercise({
    id: 'java-11-for-each-loop', title: 'Walk through an array', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A for-each loop walks through the items of an array or a list. Write a for-each loop over a `String[]` named `names` that prints each name.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Sara\", \"Mina\"};\n        for (String name : names) {\n            System.out.println(name);\n        }\n    }\n}",
    words: ['for', 'names'], shapes: ['for\\s*\\(\\s*(String|int|var)\\s+\\w+\\s*:\\s*\\w+\\s*\\)']
  }),
  exercise({
    id: 'java-12-array', title: 'Make an array', chapter: C + 'Arrays and lists', language: L, xp: 20,
    brief: 'An array holds a fixed number of values of one type. Declare a `String[]` named `fruits` holding "apple", "pear" and "plum".',
    solution: "public class Main {\n    public static void main(String[] args) {\n        String[] fruits = {\"apple\", \"pear\", \"plum\"};\n        System.out.println(java.util.Arrays.toString(fruits));\n    }\n}",
    words: ['String', 'fruits', 'apple'], shapes: ["String\\s*\\[\\s*\\]\\s+fruits\\s*=\\s*\\{\\s*\"apple\"\\s*,\\s*\"pear\"\\s*,\\s*\"plum\"\\s*\\}"]
  }),
  exercise({
    id: 'java-13-arraylist', title: 'Make a list', chapter: C + 'Arrays and lists', language: L, xp: 20,
    brief: 'An `ArrayList` grows as things are added to it. Declare an `ArrayList<String>` named `names` and add "Sara" to it.',
    solution: "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        names.add(\"Sara\");\n        System.out.println(names);\n    }\n}",
    words: ['ArrayList', 'names', 'add'], shapes: ["ArrayList<\\s*String\\s*>\\s+names","names\\.add\\s*\\(\\s*\"Sara\"\\s*\\)"]
  }),
  exercise({
    id: 'java-14-list-operations', title: 'Work with the list', chapter: C + 'Arrays and lists', language: L, xp: 20,
    brief: 'A list can be asked for its size and for one of its items. Write a script that gets the size of the list `names` and prints it.',
    solution: "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of(\"Sara\", \"Mina\");\n        System.out.println(names.size());\n    }\n}",
    words: ['names', 'size'], shapes: ['\\.size\\s*\\(\\)']
  }),
  exercise({
    id: 'java-15-method', title: 'Write a method', chapter: C + 'Methods', language: L, xp: 20,
    brief: 'A method lives inside a class and does one job. Write a class called `Calculator` with a `public int add` method that takes two `int` values and returns their sum.',
    solution: "class Calculator {\n    public int add(int left, int right) {\n        return left + right;\n    }\n}",
    words: ['class', 'Calculator', 'public', 'int', 'add', 'return'],
    shapes: ['public\\s+int\\s+add\\s*\\(', 'return\\s+\\w+\\s*\\+\\s*\\w+']
  }),
  exercise({
    id: 'java-16-method-parameters', title: 'Take the parameters', chapter: C + 'Methods', language: L, xp: 20,
    brief: 'A method takes its input as parameters. Write a class called `Formatter` with a `public String greet` method that takes a `String` named `name` and returns "Hello, " followed by the name.',
    solution: "class Formatter {\n    public String greet(String name) {\n        return \"Hello, \" + name;\n    }\n}",
    words: ['class', 'Formatter', 'String', 'greet', 'name', 'return'],
    shapes: ['public\\s+String\\s+greet\\s*\\(\\s*String\\s+\\w+']
  }),
  exercise({
    id: 'java-17-static-method', title: 'Make a static method', chapter: C + 'Methods', language: L, xp: 25,
    brief: 'A static method belongs to the class rather than to one object. Write a class called `Math2` with a `public static int square` method that takes an `int` and returns its square.',
    solution: "class Math2 {\n    public static int square(int number) {\n        return number * number;\n    }\n}",
    words: ['class', 'Math2', 'static', 'int', 'square', 'return'],
    shapes: ['public\\s+static\\s+int\\s+square\\s*\\(']
  }),
  exercise({
    id: 'java-18-this-keyword', title: 'Use the this keyword', chapter: C + 'Classes', language: L, xp: 20,
    brief: '`this` is the object the method is running on. Write a class called `Point` with a `public int x` field and a `setX` method that assigns it through `this.x`.',
    solution: "class Point {\n    public int x;\n\n    public void setX(int x) {\n        this.x = x;\n    }\n}",
    words: ['class', 'Point', 'this', 'x', 'setX'], shapes: ['this\\.x\\s*=']
  }),
  exercise({
    id: 'java-19-constructor', title: 'Write a constructor', chapter: C + 'Classes', language: L, xp: 20,
    brief: 'A constructor sets the object up when it is made. Write a class called `Car` with a `public String brand` field and a constructor that takes a `String` and sets the field.',
    solution: "class Car {\n    public String brand;\n\n    public Car(String brand) {\n        this.brand = brand;\n    }\n}",
    words: ['class', 'Car', 'public', 'String', 'brand', 'Car'],
    shapes: ['public\\s+Car\\s*\\(\\s*String\\s+\\w+']
  }),
  exercise({
    id: 'java-20-encapsulation', title: 'Hide the fields', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'Encapsulation keeps a field private and gives it a getter and a setter. Write a class called `Account` with a `private double balance` field, a `getBalance` method and a `setBalance` method.',
    solution: "class Account {\n    private double balance;\n\n    public double getBalance() {\n        return balance;\n    }\n\n    public void setBalance(double balance) {\n        this.balance = balance;\n    }\n}",
    words: ['class', 'Account', 'private', 'balance', 'getBalance', 'setBalance'],
    shapes: ["private\\s+double\\s+balance","getBalance\\s*\\(\\s*\\)","setBalance\\s*\\(\\s*double\\s+\\w+\\s*\\)"]
  }),
  exercise({
    id: 'java-21-inheritance', title: 'Extend a class', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'A child class inherits everything from its parent. Write a class called `Dog` that extends `Animal` and overrides a `sound` method that returns "Woof".',
    solution: "class Animal {\n    String sound() {\n        return \"\";\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    String sound() {\n        return \"Woof\";\n    }\n}",
    words: ['class', 'Dog', 'Animal', 'extends', 'sound', 'Woof', 'return'],
    shapes: ['class\\s+Dog\\s+extends\\s+Animal', 'String\\s+sound\\s*\\(']
  }),
  exercise({
    id: 'java-22-abstract-class', title: 'Write an abstract class', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'An abstract class cannot be made on its own. Write an abstract class called `Shape` with an abstract method `area` that returns a `double`.',
    solution: "abstract class Shape {\n    public abstract double area();\n}",
    words: ['abstract', 'class', 'Shape', 'area', 'double'],
    shapes: ['abstract\\s+class\\s+Shape', 'abstract\\s+(public\\s+)?double\\s+area']
  }),
  exercise({
    id: 'java-23-interface', title: 'Implement an interface', chapter: C + 'Classes', language: L, xp: 25,
    brief: 'A class can promise to match an interface. Write an interface called `Payable` with a `void pay` method that takes a `double`, then a class called `Card` that implements it.',
    solution: "interface Payable {\n    void pay(double amount);\n}\n\nclass Card implements Payable {\n    @Override\n    public void pay(double amount) {\n        System.out.println(\"Practice payment: \" + amount);\n    }\n}",
    words: ['interface', 'Payable', 'pay', 'class', 'Card', 'implements', 'double'],
    shapes: ['interface\\s+Payable', 'class\\s+Card\\s+implements\\s+Payable']
  }),
  exercise({
    id: 'java-24-exceptions', title: 'Catch an exception', chapter: C + 'Exceptions', language: L, xp: 25,
    brief: 'A `try` block holds the work and a `catch` block handles what goes wrong. Write a `try` that parses a number from a `String` and a `catch` that catches `NumberFormatException`.',
    solution: "public class Main {\n    public static void main(String[] args) {\n        String input = \"not a number\";\n        try {\n            int number = Integer.parseInt(input);\n            System.out.println(number);\n        } catch (NumberFormatException exception) {\n            System.out.println(\"Enter a valid number\");\n        }\n    }\n}",
    words: ['try', 'catch', 'NumberFormatException'], shapes: ['catch\\s*\\(\\s*NumberFormatException']
  }),
  exercise({
    id: 'java-25-throw-exception', title: 'Throw an exception', chapter: C + 'Exceptions', language: L, xp: 25,
    brief: 'A method can refuse an input by throwing. Write a method called `checkAge` that takes an `int` and throws an `IllegalArgumentException` when the age is under 18.',
    solution: "public class Main {\n    static void checkAge(int age) {\n        if (age < 18) {\n            throw new IllegalArgumentException(\"Age must be at least 18\");\n        }\n    }\n}",
    words: ['checkAge', 'throw', 'IllegalArgumentException'],
    shapes: ['throw\\s+new\\s+IllegalArgumentException']
  }),
  exercise({
    id: 'java-26-collections', title: 'Use a collection', chapter: C + 'Collections', language: L, xp: 25,
    brief: 'The collections live in `java.util`. Write a method called `unique` that takes a `List<String>` and returns a `Set<String>` holding the same names without repeats.',
    solution: "import java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    static Set<String> unique(List<String> names) {\n        return new LinkedHashSet<>(names);\n    }\n}",
    words: ['List', 'Set', 'unique', 'return'], shapes: ['Set<\\s*String\\s*>\\s+unique\\s*\\(']
  }),
  exercise({
    id: 'java-27-hashmap', title: 'Use a map', chapter: C + 'Collections', language: L, xp: 25,
    brief: 'A map holds pairs of a key and a value. Write a method called `countByLetter` that takes a `String` and returns a `Map<Character, Integer>` of how many times each letter appears.',
    solution: "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    static Map<Character, Integer> countByLetter(String text) {\n        Map<Character, Integer> counts = new LinkedHashMap<>();\n        for (char letter : text.toCharArray()) {\n            if (Character.isLetter(letter)) {\n                counts.merge(letter, 1, Integer::sum);\n            }\n        }\n        return counts;\n    }\n}",
    words: ['Map', 'Character', 'Integer', 'countByLetter', 'return'],
    shapes: ['Map<\\s*Character\\s*,\\s*Integer\\s*>']
  }),
  exercise({
    id: 'java-28-stream', title: 'Work with a stream', chapter: C + 'Collections', language: L, xp: 25,
    brief: 'A stream lets you work on a list without a loop. Write a method called `longNames` that takes a `List<String>` and returns a `List<String>` of the names longer than three letters.',
    solution: "import java.util.List;\n\npublic class Main {\n    static List<String> longNames(List<String> names) {\n        return names.stream().filter(name -> name.length() > 3).toList();\n    }\n}",
    words: ['longNames', 'List', 'stream', 'filter', 'return'],
    shapes: ['\\.stream\\s*\\(', '\\.filter\\s*\\(']
  }),
  exercise({
    id: 'java-29-string-methods', title: 'Use the string methods', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'A `String` is not the same as an array. Write a method called `shout` that takes a `String` and returns it in capitals.',
    solution: "import java.util.Locale;\n\npublic class Main {\n    static String shout(String text) {\n        return text.toUpperCase(Locale.ROOT);\n    }\n}",
    words: ['shout', 'String', 'toUpperCase', 'return'], shapes: ['toUpperCase\\s*\\(']
  }),
  exercise({
    id: 'java-30-string-builder', title: 'Build a string', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'Joining strings in a loop with `+` is slow. Write a method called `join` that takes a `String[]` and uses a `StringBuilder` to join the parts with a comma.',
    solution: "public class Main {\n    static String join(String[] parts) {\n        StringBuilder result = new StringBuilder();\n        for (int index = 0; index < parts.length; index++) {\n            if (index > 0) {\n                result.append(\",\");\n            }\n            result.append(parts[index]);\n        }\n        return result.toString();\n    }\n}",
    words: ['StringBuilder', 'join', 'append', 'return'], shapes: ['new\\s+StringBuilder\\s*\\(', '\\.append\\s*\\(']
  }),
  exercise({
    id: 'java-31-file-read', title: 'Read a file', chapter: C + 'Files', language: L, xp: 25,
    brief: 'A file is read with the `Files` class or with a `BufferedReader`. Write a method called `readLines` that takes a `String` path and returns a `List<String>` of the lines in it.',
    solution: "import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.List;\n\npublic class Main {\n    static List<String> readLines(String path) throws IOException {\n        return Files.readAllLines(Path.of(path));\n    }\n}",
    words: ['readLines', 'List', 'String', 'Files', 'return'],
    shapes: ['Files\\.readAllLines\\s*\\(']
  }),
  exercise({
    id: 'java-32-generics', title: 'Write a generic method', chapter: C + 'Generics', language: L, xp: 25,
    brief: 'A generic method works for any type. Write a method called `first` that takes a `List<T>` and returns a `T`, using the type parameter `T`.',
    solution: "import java.util.List;\n\npublic class Main {\n    static <T> T first(List<T> items) {\n        return items.get(0);\n    }\n}",
    words: ['first', 'List', 'T', 'return'], shapes: ['<\\s*T\\s*>', 'List<T>']
  }),
  exercise({
    id: 'java-33-wildcards', title: 'Use a wildcard', chapter: C + 'Generics', language: L, xp: 25,
    brief: 'A wildcard says that any type will do. Write a method called `sumAll` that takes a `List<? extends Number>` and returns a `double`.',
    solution: "import java.util.List;\n\npublic class Main {\n    static double sumAll(List<? extends Number> items) {\n        return items.stream().mapToDouble(Number::doubleValue).sum();\n    }\n}",
    words: ['sumAll', 'List', 'extends', 'Number', 'double', 'return'],
    shapes: ['List<\\s*\\?\\s+extends\\s+Number\\s*>']
  }),
  exercise({
    id: 'java-34-kotlin-val', title: 'Hold a value in Kotlin', chapter: 'Kotlin · Basics', language: 'kotlin', xp: 20,
    brief: 'Kotlin has `val` for a value that does not change and `var` for one that does. Write a Kotlin `val` named `greeting` holding the string "Hello, Kotlin".',
    solution: "val greeting = \"Hello, Kotlin\"",
    words: ['val', 'greeting', 'Hello'], shapes: ["\\bval\\s+greeting\\s*(?::\\s*String\\s*)?=\\s*\"Hello, Kotlin\""]
  }),
  exercise({
    id: 'java-35-kotlin-function', title: 'Write a Kotlin function', chapter: 'Kotlin · Basics', language: 'kotlin', xp: 20,
    brief: 'A Kotlin function names its return type after the parameters. Write a function called `add` that takes two `Int` values and returns an `Int`.',
    solution: "fun add(left: Int, right: Int): Int {\n    return left + right\n}",
    words: ['fun', 'add', 'Int', 'Int'], shapes: ['fun\\s+add\\s*\\(\\s*\\w+\\s*:\\s*Int\\s*,\\s*\\w+\\s*:\\s*Int\\s*\\)\\s*:\\s*Int']
  }),
  exercise({
    id: 'java-36-kotlin-null-safety', title: 'Say what may be null', chapter: 'Kotlin · Basics', language: 'kotlin', xp: 25,
    brief: 'A Kotlin type that may be null ends with a question mark. Write a function called `describe` that takes a `String?` and returns a `String`.',
    solution: "fun describe(value: String?): String {\n    return value ?: \"No value\"\n}",
    words: ['fun', 'describe', 'String', 'String'], shapes: ['\\w+\\s*:\\s*String\\?', 'fun\\s+describe']
  })
];

await writeTrack('java', exercises);
