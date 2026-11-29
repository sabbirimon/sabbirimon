/**
 * The C & C++ Lab chapters.
 *
 * The close-to-the-machine path: pointers, memory, structs, the
 * compiler and the standard library, then the C++ that added classes
 * to it. Each chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel above
 * the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const C_COURSE = {
  name: 'The Machine Bench: C & C++',
  level: 'Beginner to Intermediate',
  hours: 'About 45 hours',
  free: true,
  topics: [
    'Types, variables and the printf family',
    'Arrays and strings in a char buffer',
    'Pointers and what an address means',
    'Structs, unions, enums and typedef',
    'Taking memory with malloc and giving it back',
    'Compiling with gcc and reading the warnings',
    'The standard library you actually use',
    'C++ classes, strings and vectors'
  ],
  outcome: 'Write code that is close to the machine: pointers you can reason about, memory you take and return, and structures that hold related data.',
  needs: 'No prior C experience needed. GCC is free and the lab tells you exactly where to get it. Every exercise is a single file you compile and run.',
  tools: [
    {
      name: 'GCC',
      purpose: 'The C and C++ compiler that most of the world uses on Linux and macOS. It turns source into a binary and, with the right flags, will tell you about every mistake it can find before the program ever runs.',
      download: 'https://gcc.gnu.org/',
      linkText: 'Free from gcc.gnu.org',
      tutorial: [
        'On macOS install the Xcode command line tools with "xcode-select --install". On Linux install build-essential.',
        'Open a terminal and run "gcc --version". It should print the version number.',
        'Make a file called hello.c with a main function and run "gcc -Wall -Wextra -o hello hello.c".',
        'Run "./hello" to see the output. The -Wall and -Wextra flags ask for every warning the compiler has.',
        'Try compiling a file with a missing semicolon and read the warning — the line and column are given.'
      ],
      code: 'gcc -Wall -Wextra -std=c17 -o hello hello.c   compile\n./hello                                        run\n\ngcc -fsanitize=address -g -o hello hello.c      with the memory checker'
    },
    {
      name: 'cppreference.com',
      purpose: 'The reference for the C and C++ standard libraries. When you know what you want but not the exact name of the function, this is where you find it, with the signature and a worked example.',
      download: 'https://en.cppreference.com/w/',
      linkText: 'The reference at cppreference.com',
      tutorial: [
        'Open the site and use the search box at the top to look for a function name.',
        'Pick the C or C++ reference from the language switcher at the top of the page.',
        'Read the summary line first: it gives the signature and what the function does.',
        'Check the parameters and the return value, then look at the example under the function.',
        'Look up the header the function needs — the page always says which one to include.'
      ],
      code: 'Looking up strlen:\n\n  size_t strlen(const char *s);\n\n  #include <string.h>\n  size_t n = strlen("Imon");'
    },
    {
      name: 'Valgrind',
      purpose: 'The memory checker for C. It runs your program and watches every read and write, then tells you which line touched memory it should not have. It is how a leak or an overrun is found rather than guessed at.',
      download: 'https://valgrind.org/downloads/',
      linkText: 'Free from valgrind.org',
      tutorial: [
        'Install Valgrind and check it with "valgrind --version".',
        'Compile your program with the debug flag: "gcc -Wall -Wextra -g -o prog prog.c".',
        'Run it under Valgrind with "valgrind ./prog" and read the summary at the end.',
        'A leak report names the line that lost the memory; a heap block error names the line that read it wrongly.',
        'Use "--leak-check=full --show-leak-kinds=all" when you want the detail on the leaks.'
      ],
      code: 'valgrind ./prog\nvalgrind --leak-check=full --show-leak-kinds=all ./prog\n\n// ==1234== LEAK SUMMARY:\n// ==1234==    definitely lost: 16 bytes in 1 blocks'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const C_CHAPTERS = {
  'C · Basics': {
    goal: 'Write a C program and be sure what every type holds.',
    material: [
      {
        title: 'Every program starts at main',
        body: 'A C program begins with the `main` function and execution starts there. The headers come first, and each one declares the functions you are allowed to call from that part of the standard library.',
        code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world\\n");\n    return 0;\n}\n\n// gcc -Wall -Wextra -o hello hello.c && ./hello'
      },
      {
        title: 'The types you will use',
        body: 'C has a handful of types and the sizes depend on the machine. `int` is the default whole number, `double` the default decimal, and `char` is a single byte. `size_t` is the type of a size and it is never negative.',
        code: 'int    count = 42;          // whole number\ndouble price = 19.99;        // decimal\nchar   grade = \'A\';         // one byte\nfloat  ratio = 0.5f;         // smaller decimal\n\nsize_t len = strlen("Imon");  // a size, unsigned\nlong   big = 9000000000L;    // a big whole number',
        chart: {
          kind: 'bar',
          title: 'The types and how many bytes they take',
          caption: 'sizeof is a compile-time constant, so asking for it costs nothing at run time.',
          data: [
            { label: 'char', value: 1, color: '#65b2ff' },
            { label: 'short', value: 2, color: '#95ffa4' },
            { label: 'int', value: 4, color: '#ffb86c' },
            { label: 'long', value: 8, color: '#b9a6ff' },
            { label: 'double', value: 8, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Constants',
        body: 'The keyword `const` says a value will not change, and the compiler will refuse to let you change it. `#define` is the older way and is done by the preprocessor before the compiler sees anything.',
        code: 'const int MAX_SCORES = 100;\n\n#define PI 3.14159\n#define SQUARE(x) ((x) * (x))\n\n// const is checked by the compiler; #define is text substitution'
      },
      {
        title: 'printf and scanf',
        body: 'printf prints and scanf reads. The format string says what the values are, and the types in the arguments have to match the conversions exactly, or the values are printed wrong.',
        code: '#include <stdio.h>\n\nint score = 42;\ndouble price = 19.99;\nchar name[20];\n\nprintf("%s scored %d points (%.2f)\\n", "Imon", score, price);\nscanf("%19s", name);   // the 19 stops it reading past the buffer'
      },
      {
        title: 'The compiler is the teacher',
        body: 'C will let you write a lot of things that are wrong, and most of them are found at compile time. The warnings are not noise: `-Wall -Wextra` turns on nearly all of them, and a program that compiles with no warnings is one worth trusting.',
        code: "gcc -Wall -Wextra -std=c17 -o prog prog.c\n\n// Common warnings worth reading:\n//   implicit declaration of function\n//   unused variable\n//   comparison between signed and unsigned\n//   format '%d' expects int but argument has type long"
      }
    ],
    exam: 'Write a program with a main function that prints a formatted line and reads a value from the keyboard, and compile it with the warnings on.',
    outcome: 'You can write a C program that compiles cleanly and you can read what the compiler is telling you.'
  },

  'C · Arrays and strings': {
    goal: 'Hold a fixed set of values and work with text in a buffer.',
    material: [
      {
        title: 'An array is a run of memory',
        body: 'An array holds values of one type back to back, and its size is part of its type. The first index is zero, so the last valid index is the length minus one.',
        code: '#include <stdio.h>\n\nint scores[3] = {42, 91, 77};\n\nprintf("%d\\n", scores[0]);   // 42\nprintf("%d\\n", scores[2]);   // 77\nprintf("%zu\\n", sizeof scores / sizeof scores[0]);   // 3',
        chart: {
          kind: 'meters',
          title: 'How the memory is laid out',
          caption: 'The elements sit next to each other, so the address of one plus its index times the size gives the next.',
          data: [
            { label: 'One int', value: 4, max: 40, color: '#65b2ff' },
            { label: 'An array of ten ints', value: 40, max: 40, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Asking how big a type is',
        body: '`sizeof` gives the size of a type or a value in bytes. It is a compile-time constant, and dividing the size of an array by the size of its first element gives the number of elements.',
        code: '#include <stdio.h>\n\nprintf("%zu\\n", sizeof(int));      // 4 on most machines\nprintf("%zu\\n", sizeof(double));   // 8\nprintf("%zu\\n", sizeof(char));     // 1\n\nint scores[5];\nprintf("%zu\\n", sizeof scores / sizeof scores[0]);   // 5'
      },
      {
        title: 'A string is a char array with a zero at the end',
        body: 'A C string is a run of characters finished by a null byte. The array has to be one longer than the text, and every string function looks for that zero, which is why a string that is not terminated is a bug waiting to happen.',
        code: '#include <stdio.h>\n\nchar name[6] = "Imon";   // five characters plus the zero\n\nprintf("%s\\n", name);\nprintf("%c\\n", name[0]);   // I\n\n// char name[5] = "Imon";  is an error: no room for the zero',
        chart: {
          kind: 'bar',
          title: 'The bytes of a short string',
          caption: 'The four letters take four bytes and the terminator takes a fifth. That is why the length is one more than the number of letters.',
          data: [
            { label: 'H', value: 1, color: '#65b2ff' },
            { label: 'e', value: 1, color: '#95ffa4' },
            { label: 'l', value: 1, color: '#ffb86c' },
            { label: 'l', value: 1, color: '#b9a6ff' },
            { label: 'o', value: 1, color: '#63f2f1' },
            { label: '\0', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Copying and comparing strings',
        body: 'The `=` operator copies the address, not the text, so two string variables end up sharing the same memory. `strcpy` copies the characters and `strcmp` compares the contents, and it returns zero when they are the same.',
        code: '#include <stdio.h>\n#include <string.h>\n\nchar first[20];\nchar second[20];\n\nstrcpy(first, "Classes");\nstrcpy(second, first);\n\nif (strcmp(first, second) == 0) {\n    printf("the same text\\n");\n}\n\nprintf("%zu\\n", strlen(first));   // 7'
      },
      {
        title: 'Two-dimensional arrays',
        body: 'An array of arrays is written as a second pair of brackets, and a row is itself an array. The first index picks the row and the second picks the item within it.',
        code: '#include <stdio.h>\n\nint grid[2][3] = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\nfor (int row = 0; row < 2; row++) {\n    for (int col = 0; col < 3; col++) {\n        printf("%d ", grid[row][col]);\n    }\n    printf("\\n");\n}'
      }
    ],
    exam: 'Declare a two-dimensional array, copy one string into a buffer with strcpy and compare it with strcmp.',
    outcome: 'You can hold values in arrays and handle text in a char buffer without running off the end.'
  },

  'C · Pointers': {
    goal: 'Hold an address and read and write through it.',
    material: [
      {
        title: 'A pointer is an address',
        body: 'A pointer variable holds the address of another variable. The `&` operator takes the address of a variable and `*` in front of a pointer reads the value at that address.',
        code: '#include <stdio.h>\n\nint score = 42;\nint *pointer = &score;\n\nprintf("%p\\n", (void *)pointer);   // the address\nprintf("%d\\n", *pointer);           // 42, the value\n\n*pointer = 91;\nprintf("%d\\n", score);            // 91, changed through the pointer',
        chart: {
          kind: 'meters',
          title: 'What a pointer points at',
          caption: 'The pointer holds the address; the size it prints is the size of the address, not of the thing it points at.',
          data: [
            { label: 'Address of an int', value: 4, max: 8, color: '#65b2ff' },
            { label: 'Address of a pointer', value: 8, max: 8, color: '#ffb86c' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=2ybLD6_2gKM',
          title: 'You will never ask about pointers again',
          author: 'Low Level',
          caption: 'The one idea that makes the rest of the pointer chapter obvious: a pointer is an address, and an address is a number.'
        }
      },
      {
        title: 'Null is the pointer that points nowhere',
        body: 'A pointer that has not been given an address holds garbage unless you set it to null. Every pointer should be checked before it is used, and a null check is the difference between a crash and a message.',
        code: '#include <stdio.h>\n\nint *pointer = NULL;\n\nif (pointer == NULL) {\n    printf("nothing to read yet\\n");\n} else {\n    printf("%d\\n", *pointer);\n}'
      },
      {
        title: 'Pointers and functions',
        body: "A function parameter is normally passed by value, so the caller's variable is untouched. Passing a pointer passes the address, so the function can change the original.",
        code: '#include <stdio.h>\n\nvoid add_one(int *value) {\n    *value = *value + 1;\n}\n\nint main(void) {\n    int score = 42;\n    add_one(&score);\n    printf("%d\\n", score);   // 43\n    return 0;\n}'
      },
      {
        title: 'Walking an array with a pointer',
        body: "An array's name is already the address of its first element, so a pointer can step through the elements one after another. The end of the array is one past the last element, and that pointer is never dereferenced.",
        code: '#include <stdio.h>\n\nint scores[4] = {42, 91, 77, 55};\nint *end = scores + 4;\n\nfor (int *p = scores; p != end; ++p) {\n    printf("%d ", *p);\n}\nprintf("\\n");'
      },
      {
        title: 'Pointing at an array',
        body: 'A pointer can hold the address of the first element of an array, and then the two ways of writing the same thing are interchangeable: `scores[2]` and `*(scores + 2)`. The brackets are only a shorthand.',
        code: '#include <stdio.h>\n\nint scores[4] = {42, 91, 77, 55};\nint *first = scores;\n\nprintf("%d\\n", scores[2]);    // 77\nprintf("%d\\n", *(first + 2));  // 77, the same thing\nprintf("%d\\n", first[2]);     // 77, and the same again\n\nfirst = &scores[0];            // also the same'
      },
      {
        title: 'The pointer and the const',
        body: 'A `const` pointer to a value means the pointer may move but the value may not be changed through it. A pointer to a `const` means the opposite: the pointer is fixed and the value it points at is read-only.',
        code: 'const int *a;   // the value may not change, the pointer may\nint *const b;       // the pointer may not change, the value may\nconst int *const c; // neither may change\n\n*a = 5;   // error\n*b = 5;   // fine'
      }
    ],
    exam: 'Take the address of a variable, change the variable through a pointer and pass a pointer to a function.',
    outcome: "You can work with addresses, and you know why a pointer is passed when a function should change the caller's value."
  },

  'C · Structs': {
    goal: 'Group related values into one thing.',
    material: [
      {
        title: 'A struct holds several values of different types',
        body: 'A struct names a group of values. It holds them together under one name, which is what lets a function take one argument instead of five.',
        code: '#include <stdio.h>\n\nstruct Topic {\n    char title[40];\n    int exercises;\n    double hours;\n};\n\nstruct Topic java = {"Classes", 12, 3.5};\n\nprintf("%s has %d exercises\\n", java.title, java.exercises);'
      },
      {
        title: 'typedef, so the name is shorter',
        body: 'Writing `struct Topic` every time is tiring. A typedef gives the struct another name, and the usual convention is to call the struct something like `Topic` and the short form `topic_t`.',
        code: '#include <stdio.h>\n\ntypedef struct {\n    char title[40];\n    int exercises;\n} Topic;\n\ntypedef struct {\n    int x;\n    int y;\n} Point;\n\nTopic java = {"Classes", 12};\nPoint p = {3, 4};'
      },
      {
        title: 'A struct inside a struct',
        body: 'A struct can hold another struct as one of its fields, and the inner one is reached with a dot for each level. This is how a small type is built out of smaller ones.',
        code: '#include <stdio.h>\n\ntypedef struct {\n    int x;\n    int y;\n} Point;\n\ntypedef struct {\n    char title[40];\n    Point position;\n    int exercises;\n} Topic;\n\nTopic java = {"Classes", {3, 4}, 12};\n\nprintf("%d\\n", java.position.x);   // 3\njava.position.y = 9;'
      },
      {
        title: 'Unions share one block of memory',
        body: 'A union holds its members in the same place, so it is the size of the largest member rather than the sum. Only one member is meaningful at a time, which is why the tags are checked.',
        code: '#include <stdio.h>\n\nunion Value {\n    int number;\n    double decimal;\n    char letter;\n};\n\nunion Value v;\nv.number = 42;\n\nprintf("%zu\\n", sizeof v);   // 8, the largest member\n\nstruct Tagged {\n    int tag;               // 1 number, 2 decimal, 3 letter\n    union Value value;\n};'
      },
      {
        title: 'An enum names a set of choices',
        body: 'An enum gives names to a list of whole numbers, which makes the code readable and stops you using a magic number. The values go up by one unless you say otherwise.',
        code: '#include <stdio.h>\n\nenum Level {\n    BEGINNER = 1,\n    INTERMEDIATE,\n    ADVANCED\n};\n\nenum Level level = INTERMEDIATE;\n\nprintf("%d\\n", level);   // 2'
      }
    ],
    exam: 'Define a struct with two fields, nest one struct inside another and define an enum with three values.',
    outcome: 'You can group related data into a named type and pass it around as one thing.'
  },

  'C · Memory': {
    goal: 'Take memory when you need it and give it back when you are done.',
    material: [
      {
        title: 'malloc gives you a block of memory',
        body: '`malloc` asks the system for a block of memory and hands back a pointer to it. The block is not initialised, and the size is given in bytes, so you have to work out how many you need yourself.',
        code: '#include <stdio.h>\n#include <stdlib.h>\n\nint *numbers = malloc(5 * sizeof *numbers);\nif (numbers == NULL) {\n    fprintf(stderr, "out of memory\\n");\n    return 1;\n}\n\nfor (int i = 0; i < 5; i++) numbers[i] = i * 10;\nprintf("%d\\n", numbers[4]);   // 40',
        chart: {
          kind: 'bar',
          title: 'The allocation functions and what they give back',
          caption: 'calloc zeroes the memory before handing it over, which saves a loop but costs a pass over the block.',
          data: [
            { label: 'malloc — uninitialised', value: 1, color: '#f92672' },
            { label: 'calloc — zeroed', value: 1, color: '#95ffa4' },
            { label: 'realloc — resized', value: 1, color: '#65b2ff' },
            { label: 'free — released', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'calloc starts the memory cleared',
        body: '`calloc` takes a count and a size and gives back memory that is already set to zero, which saves you a loop when every byte matters. `realloc` makes a block bigger, and may move it.',
        code: '#include <stdio.h>\n#include <stdlib.h>\n\nint *numbers = calloc(5, sizeof *numbers);\nnumbers[0] = 42;   // the rest are already zero\n\nnumbers = realloc(numbers, 10 * sizeof *numbers);\nif (numbers == NULL) {\n    fprintf(stderr, "out of memory\\n");\n    return 1;\n}'
      },
      {
        title: 'Every malloc needs a free',
        body: 'Memory taken with malloc has to be given back with free, and free must be called exactly once for each block. Memory that is never freed is a leak; memory that is freed twice is worse, because the second free may corrupt the heap.',
        code: '#include <stdio.h>\n#include <stdlib.h>\n\nint *numbers = malloc(5 * sizeof *numbers);\nif (numbers == NULL) return 1;\n\nnumbers[0] = 42;\n\nfree(numbers);\nnumbers = NULL;   // so a second free is a crash, not a corruption'
      },
      {
        title: 'Let the memory checker find the mistakes',
        body: 'The address sanitizer is a compiler flag that adds a check to every memory access. It catches the mistakes a normal run does not: reading past the end of a block, freeing the same block twice, using memory after it was freed.',
        code: 'gcc -Wall -Wextra -fsanitize=address -g -o prog prog.c\n./prog\n\n// AddressSanitizer: heap-buffer-overflow on address 0x60200000...\n// The report says exactly which line did it.'
      }
    ],
    exam: 'Take a block of memory, check that you got it, fill it and give it back, and say what the address sanitizer is for.',
    outcome: 'You can manage memory by hand and know how to catch the mistakes when you get them wrong.'
  },

  'C++ · Basics': {
    goal: 'Use the parts of C++ that take the ceremony out of C.',
    material: [
      {
        title: 'A namespace keeps your names apart',
        body: 'C++ has a huge library and putting everything in the global namespace would cause collisions. A namespace groups names, and `std` is the one the standard library lives in.',
        code: '#include <iostream>\n#include <string>\n\nnamespace notes {\n    const int MAX = 100;\n}\n\nint main() {\n    std::string title = "Classes";\n    std::cout << title << " " << notes::MAX << "\\n";\n    return 0;\n}'
      },
      {
        title: 'std::string holds text',
        body: 'A C++ string owns its characters and grows when you add to it, so there is no buffer size to get wrong. It is the reason most C++ code never touches a char array again.',
        code: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = "Classes";\n    title += " and Lists";\n\n    std::cout << title << "\\n";\n    std::cout << title.size() << "\\n";\n    std::cout << title.substr(0, 7) << "\\n";\n    std::cout << (title.find("Lists") != std::string::npos) << "\\n";\n    return 0;\n}'
      },
      {
        title: 'cout writes to the screen',
        body: 'The output streams are chained: `std::cout` takes what you give it and passes it along. An endl writes a newline and flushes the stream, which is slow, so a "\\n" is usually better.',
        code: '#include <iostream>\n\nint main() {\n    int score = 42;\n    double price = 19.99;\n\n    std::cout << "score: " << score\n              << ", price: " << price\n              << "\\n";\n\n    std::cerr << "something went wrong\\n";   // for errors\n    return 0;\n}'
      },
      {
        title: 'A class bundles data and behaviour',
        body: 'A C++ class holds data privately by default and gives it a public face through methods. A constructor sets it up and a destructor tidies up, and the compiler calls them for you.',
        code: '#include <iostream>\n#include <string>\n\nclass Topic {\npublic:\n    explicit Topic(std::string title) : title_(std::move(title)) {}\n\n    const std::string& title() const { return title_; }\n    void add_exercise() { exercises_++; }\n    int exercises() const { return exercises_; }\n\nprivate:\n    std::string title_;\n    int exercises_ = 0;\n};\n\nint main() {\n    Topic java("Classes");\n    java.add_exercise();\n    std::cout << java.title() << " " << java.exercises() << "\\n";\n    return 0;\n}'
      },
      {
        title: 'std::vector is the list you will use',
        body: 'A vector is a list that grows, and it knows its own length. It is checked when you read it, and `at` throws when the index is wrong while `[]` does not.',
        code: '#include <iostream>\n#include <vector>\n#include <string>\n\nint main() {\n    std::vector<std::string> topics;\n    topics.push_back("Classes");\n    topics.push_back("Lists");\n\n    for (const auto& topic : topics) {\n        std::cout << topic << "\\n";\n    }\n\n    std::cout << topics.size() << "\\n";\n    try {\n        std::cout << topics.at(9) << "\\n";\n    } catch (const std::out_of_range& error) {\n        std::cout << "no such topic\\n";\n    }\n    return 0;\n}'
      }
    ],
    exam: 'Write a class with a constructor and a private field, put a vector of strings on the screen, and say what a namespace is for.',
    outcome: 'You can write C++ that uses the standard library instead of handling strings and lists by hand.'
  }
};
