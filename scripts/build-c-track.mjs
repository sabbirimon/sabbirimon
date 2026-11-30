/**
 * The C and C++ track.
 *
 * The exercises follow the w3schools C topic list: the language itself
 * first, then the arrays and strings, then the pointers, then the
 * structs and the memory, and finally the C++ that came out of all of
 * that.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'c';
const X = 'cpp';
const C = 'C · ';
const P = 'C++ · ';

const exercises = [
  /* -- C · Basics -------------------------------------------------- */
  exercise({
    id: 'c-01-hello-world', title: 'Print your first line', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Every C program starts at `main`. Include the standard input and output header `<stdio.h>`, write an `int main(void)` function, and call `printf` to print the text "Hello World" on the screen.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello World\\n\");\n    return 0;\n}",
    words: ['int', 'main', 'printf'],
    shapes: ["#include\\s*<stdio\\.h>","int\\s+main\\s*\\(\\s*void\\s*\\)","printf\\s*\\(\\s*\"Hello World(?:\\\\n)?\"\\s*\\)"]
  }),
  exercise({
    id: 'c-02-variables', title: 'Declare your first variables', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A variable is declared by writing its type and then its name. Declare an `int` named `age` holding 30 and a `double` named `price` holding 19.99, then print both of them with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int age = 30;\n    double price = 19.99;\n    printf(\"%d %.2f\\n\", age, price);\n    return 0;\n}",
    words: ['int', 'double', 'age', 'price', 'printf'],
    shapes: ['int\\s+age\\s*=\\s*30', 'double\\s+price\\s*=\\s*19\\.99']
  }),
  exercise({
    id: 'c-03-const', title: 'Fix a value in place', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'The `const` keyword stops a value from changing after it is set. Declare a `const int` named `MAX` holding 100, and print that value with `printf` so the number is on the screen.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    const int MAX = 100;\n    printf(\"%d\\n\", MAX);\n    return 0;\n}",
    words: ['const', 'int', 'MAX', 'printf'],
    shapes: ['const\\s+int\\s+MAX\\s*=\\s*100']
  }),
  exercise({
    id: 'c-04-float-and-double', title: 'Hold a number with a fraction', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'C has two ways to hold a number that has a fraction in it. Declare a `float` named `ratio` holding 0.5 and a `double` named `precise` holding 3.14159, then print both values with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    float ratio = 0.5f;\n    double precise = 3.14159;\n    printf(\"%.1f %.5f\\n\", ratio, precise);\n    return 0;\n}",
    words: ['float', 'double', 'ratio', 'precise', 'printf'],
    shapes: ['float\\s+ratio\\s*=\\s*0\\.5', 'double\\s+precise\\s*=']
  }),
  exercise({
    id: 'c-05-scanf', title: 'Read a value from the keyboard', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'The `scanf` function reads what the learner types in. Declare an `int` named `count`, read a number into it with `scanf` using the `%d` format and the address of `count`, then print the value with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int count;\n    if (scanf(\"%d\", &count) != 1) {\n        return 1;\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}",
    words: ['int', 'count', 'scanf', 'printf'],
    shapes: ["scanf\\s*\\(\\s*\"%d\"\\s*,\\s*&\\s*count\\s*\\)","printf\\s*\\(\\s*\"%d(?:\\\\n)?\"\\s*,\\s*count\\s*\\)"]
  }),
  exercise({
    id: 'c-06-if-else', title: 'Choose between two paths', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'An `if` runs its block only when the condition holds, and `else` covers the case where it does not. Write an `if` that prints "Pass" when an `int` named `score` is at least 50, and an `else` that prints "Fail".',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int score = 50;\n    if (score >= 50) {\n        printf(\"Pass\\n\");\n    } else {\n        printf(\"Fail\\n\");\n    }\n    return 0;\n}",
    words: ['if', 'else', 'score', 'Pass', 'Fail'],
    shapes: ['if\\s*\\(', 'else\\s*\\{']
  }),
  exercise({
    id: 'c-07-switch', title: 'Match a value with switch', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `switch` sends one value down to the `case` that matches it. Write a `switch` on an `int` named `day` with a `case 1` that prints "Monday" and a `default` that prints "Unknown".',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int day = 1;\n    switch (day) {\n        case 1:\n            printf(\"Monday\\n\");\n            break;\n        default:\n            printf(\"Unknown\\n\");\n            break;\n    }\n    return 0;\n}",
    words: ['switch', 'case', 'default', 'day'],
    shapes: ['switch\\s*\\(', 'case\\s+1\\s*:']
  }),
  exercise({
    id: 'c-08-while', title: 'Repeat with a while loop', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `while` loop runs as long as its condition holds. Write a `while` loop that counts an `int` named `i` from 1 up to 5, printing each value with `printf` as the loop turns over.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    while (i <= 5) {\n        printf(\"%d\\n\", i);\n        i++;\n    }\n    return 0;\n}",
    words: ['while', 'int', 'i', 'printf'],
    shapes: ['while\\s*\\(']
  }),
  exercise({
    id: 'c-09-for', title: 'Repeat with a for loop', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `for` loop keeps the start, the condition and the step together in one place. Write a `for` loop that starts an `int` counter at 1 and prints the numbers from 1 to 5 with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    for (int counter = 1; counter <= 5; counter++) {\n        printf(\"%d\\n\", counter);\n    }\n    return 0;\n}",
    words: ['for', 'printf'],
    shapes: ['for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1']
  }),
  exercise({
    id: 'c-10-do-while', title: 'Repeat at least once with do-while', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `do-while` loop runs its body before it checks the condition, so the body always runs at least one time. Write a `do-while` loop that prints the text "At least once" with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int repeat = 0;\n    do {\n        printf(\"At least once\\n\");\n    } while (repeat);\n    return 0;\n}",
    words: ['do', 'while', 'printf'],
    shapes: ['do\\s*\\{', 'while\\s*\\(']
  }),
  exercise({
    id: 'c-11-break-continue', title: 'Stop and skip with break and continue', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'The `break` statement leaves a loop early and `continue` skips straight to the next turn of it. Write a `for` loop over an `int` named `i` that uses `continue` for the even numbers and `break` when `i` reaches 10.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 10; i++) {\n        if (i == 10) {\n            break;\n        }\n        if (i % 2 == 0) {\n            continue;\n        }\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
    words: ['for', 'break', 'continue', 'i'],
    shapes: ['break\\s*;', 'continue\\s*;']
  }),
  exercise({
    id: 'c-12-function-return', title: 'Write a function that returns a value', chapter: C + 'Basics', language: L, xp: 25,
    brief: 'A function has a return type and hands a value back with `return`. Write an `int` function called `square` that takes an `int` named `n` and returns `n` multiplied by itself.',
    solution: "int square(int n) {\n    return n * n;\n}",
    words: ['int', 'square', 'return', 'n'],
    shapes: ['int\\s+square\\s*\\(\\s*int\\s+\\w+', 'return\\s+']
  }),
  exercise({
    id: 'c-13-function-parameters', title: 'Pass values into a function', chapter: C + 'Basics', language: L, xp: 25,
    brief: 'A function takes its work in as parameters. Write a `double` function called `average` that takes two `double` parameters and returns the average of the two numbers it was given.',
    solution: "double average(double a, double b) {\n    return a / 2.0 + b / 2.0;\n}",
    words: ['double', 'average', 'return'],
    shapes: ['double\\s+average\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+']
  }),
  exercise({
    id: 'c-14-void-function', title: 'Write a function that gives nothing back', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `void` function does its work and hands nothing back to the caller. Write a `void` function called `greet` that takes a `char` array named `name` and prints it with `printf`.',
    solution: "#include <stdio.h>\n\nvoid greet(char name[]) {\n    printf(\"%s\\n\", name);\n}",
    words: ['void', 'greet', 'char', 'printf'],
    shapes: ['void\\s+greet\\s*\\(\\s*char\\s+\\w+\\s*\\[\\s*\\]']
  }),

  /* -- C · Arrays and strings --------------------------------------- */
  exercise({
    id: 'c-15-array-declaration', title: 'Declare an array and read one of its items', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'An array holds a fixed number of values of one type, and each item is reached by its index. Declare an `int` array named `scores` with 5 elements, set the third one to 30, and print that item with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {0};\n    scores[2] = 30;\n    printf(\"%d\\n\", scores[2]);\n    return 0;\n}",
    words: ['int', 'scores', 'printf'],
    shapes: ['int\\s+scores\\s*\\[\\s*5\\s*\\]', 'scores\\s*\\[\\s*2\\s*\\]']
  }),
  exercise({
    id: 'c-16-sizeof', title: 'Ask how much space a type takes', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'The `sizeof` operator gives the size of a type in bytes. Use `sizeof` on the type `int` and on the type `double`, and print both of the sizes with `printf` so the numbers show up on the screen.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    printf(\"int: %zu, double: %zu\\n\", sizeof(int), sizeof(double));\n    return 0;\n}",
    words: ['sizeof', 'printf', 'int', 'double'],
    shapes: ['sizeof\\s*\\(\\s*int\\s*\\)', 'sizeof\\s*\\(\\s*double\\s*\\)']
  }),
  exercise({
    id: 'c-17-char-string', title: 'Hold a string in a char array', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'A string in C is a `char` array that ends with a null byte. Declare a `char` array named `name` holding the text "Sara", print it with `printf`, and then print its length with `strlen` from the string header.',
    solution: "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[] = \"Sara\";\n    printf(\"%s\\n%zu\\n\", name, strlen(name));\n    return 0;\n}",
    words: ['char', 'name', 'printf', 'strlen'],
    shapes: ['char\\s+name\\s*\\[\\s*\\]\\s*=', 'strlen\\s*\\(']
  }),
  exercise({
    id: 'c-18-string-functions', title: 'Copy and compare strings', chapter: C + 'Arrays and strings', language: L, xp: 25,
    brief: 'The `strcpy` function copies one string into another and `strcmp` compares two of them. Declare two `char` arrays named `first` and `second`, copy `first` into `second` with `strcpy`, then compare them with `strcmp` and print the result.',
    solution: "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char first[] = \"Sara\";\n    char second[sizeof first];\n    strcpy(second, first);\n    printf(\"%d\\n\", strcmp(first, second));\n    return 0;\n}",
    words: ['char', 'first', 'second', 'strcpy', 'strcmp', 'printf'],
    shapes: ['strcpy\\s*\\(', 'strcmp\\s*\\(']
  }),
  exercise({
    id: 'c-19-two-dimensional-array', title: 'Make a two-dimensional array', chapter: C + 'Arrays and strings', language: L, xp: 25,
    brief: "Declare a 3-by-3 int array named grid. Using zero-based indexes, put 42 in grid[1][2] (second row, third column) and print that element with printf.",
    solution: "#include <stdio.h>\n\nint main(void) {\n    int grid[3][3] = {0};\n    grid[1][2] = 42;\n    printf(\"%d\\n\", grid[1][2]);\n    return 0;\n}",
    words: ['int', 'grid', 'printf'],
    shapes: ['int\\s+grid\\s*\\[\\s*3\\s*\\]\\s*\\[\\s*3\\s*\\]', 'grid\\s*\\[\\s*1\\s*\\]\\s*\\[\\s*2\\s*\\]']
  }),

  /* -- C · Pointers ------------------------------------------------ */
  exercise({
    id: 'c-20-pointer-declaration', title: 'Declare a pointer', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'A pointer variable holds the address of another variable. Declare an `int` named `value` holding 42 and an `int` pointer named `ptr` that points at it, using the address-of operator `&` to get that address.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int value = 42;\n    int *ptr = &value;\n    printf(\"%d\\n\", *ptr);\n    return 0;\n}",
    words: ['int', 'value', 'ptr'],
    shapes: ['int\\s*\\*\\s*ptr\\s*=', '&\\s*value'],
    avoid: ['int\\s+ptr\\s*=']
  }),
  exercise({
    id: 'c-21-address-of', title: 'Take the address of a variable', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'The `&` operator gives the address of a variable rather than its value. Declare an `int` named `count` holding 7, then print the address of `count` with `printf` using the `&` operator inside the call.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int count = 7;\n    printf(\"%p\\n\", (void *)&count);\n    return 0;\n}",
    words: ['int', 'count', 'printf'],
    shapes: ["int\\s+count\\s*=\\s*7\\b","printf\\s*\\(\\s*\"%p(?:\\\\n)?\"\\s*,\\s*\\(\\s*void\\s*\\*\\s*\\)\\s*&\\s*count\\s*\\)"]
  }),
  exercise({
    id: 'c-22-dereference', title: 'Read through a pointer', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'The `*` operator in front of a pointer reads the value that the pointer points at. Declare an `int` named `number` holding 25, an `int` pointer named `p` set to the address of `number`, and print the value behind `p` with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int number = 25;\n    int *p = &number;\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
    words: ['int', 'number', 'printf'],
    shapes: ["int\\s*\\*\\s*p\\s*=\\s*&\\s*number\\b","printf\\s*\\(\\s*\"%d(?:\\\\n)?\"\\s*,\\s*\\*\\s*p\\s*\\)"]
  }),
  exercise({
    id: 'c-23-pointer-arithmetic', title: 'Move a pointer along an array', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'Adding a number to a pointer moves it along to another item of the array. Declare an `int` array named `values` with 3 elements, an `int` pointer named `p` set to the start of `values`, and print the second item through the pointer with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int values[3] = {10, 20, 30};\n    int *p = values;\n    printf(\"%d\\n\", *(p + 1));\n    return 0;\n}",
    words: ['int', 'values', 'printf'],
    shapes: ['int\\s*\\*\\s*p\\s*=', '\\*\\s*\\(\\s*p\\s*\\+\\s*1\\s*\\)']
  }),
  exercise({
    id: 'c-24-pointer-to-array', title: 'Point at an array', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A pointer can point at the first item of an array, and the items are then reached by their index. Declare an `int` array named `row` with 3 elements, an `int` pointer named `p` set to the start of `row`, and print the second item through `p` with `printf`.',
    solution: "#include <stdio.h>\n\nint main(void) {\n    int row[3] = {10, 20, 30};\n    int *p = row;\n    printf(\"%d\\n\", p[1]);\n    return 0;\n}",
    words: ['int', 'row', 'printf'],
    shapes: ['int\\s*\\*\\s*p\\s*=\\s*row', 'p\\s*\\[\\s*1\\s*\\]']
  }),
  exercise({
    id: 'c-25-pointer-parameter', title: 'Take a pointer as a parameter', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A function can take a pointer so that it is able to change the variable of the caller. Write a `void` function called `doubleIt` that takes an `int` pointer named `n` and doubles the value it points at, then call it with the address of an `int` named `value`.',
    solution: "#include <stdio.h>\n\nvoid doubleIt(int *n) {\n    *n *= 2;\n}\n\nint main(void) {\n    int value = 21;\n    doubleIt(&value);\n    printf(\"%d\\n\", value);\n    return 0;\n}",
    words: ['void', 'doubleIt', 'int', 'value'],
    shapes: ['void\\s+doubleIt\\s*\\(\\s*int\\s*\\*\\s*\\w+', '&\\s*value']
  }),
  exercise({
    id: 'c-26-null-void-pointer', title: 'Handle a pointer that points at nothing', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A pointer that points at nothing is written `NULL`, and a `void *` points at memory of any type at all. Write a function called `isNull` that takes a `void *` pointer named `p` and returns whether `p` equals `NULL`.',
    solution: "#include <stdbool.h>\n#include <stddef.h>\n\nbool isNull(void *p) {\n    return p == NULL;\n}",
    words: ['void', 'NULL', 'isNull', 'return'],
    shapes: ['void\\s*\\*\\s*p', 'p\\s*==\\s*NULL']
  }),

  /* -- C · Structs ------------------------------------------------- */
  exercise({
    id: 'c-27-struct-and-union', title: 'Group values in a struct and a union', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'A `struct` holds several values of different types under one name, while a `union` keeps the same members but shares one block of memory. Declare a `struct` called `Point` with an `int` member named `x` and an `int` member named `y`, and a `union` called `PointValue` with a `double` member named `number`.',
    solution: "struct Point {\n    int x;\n    int y;\n};\n\nunion PointValue {\n    double number;\n};",
    words: ['struct', 'union', 'Point', 'PointValue', 'x', 'y', 'number'],
    shapes: ['struct\\s+Point\\s*\\{', 'union\\s+PointValue\\s*\\{']
  }),
  exercise({
    id: 'c-28-typedef', title: 'Give a struct a shorter name', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'A `typedef` gives a type a shorter name so that the rest of the code reads better. Use `typedef` on a `struct` called `Point` that has an `int` member named `x`, then declare a `Point` named `origin` and print the `x` member with `printf`.',
    solution: "#include <stdio.h>\n\ntypedef struct Point {\n    int x;\n} Point;\n\nint main(void) {\n    Point origin = {0};\n    printf(\"%d\\n\", origin.x);\n    return 0;\n}",
    words: ['typedef', 'struct', 'Point', 'origin', 'printf'],
    shapes: ['typedef\\s+struct\\s+\\w+', 'struct\\s+Point\\s*\\{']
  }),
  exercise({
    id: 'c-29-nested-struct', title: 'Put one struct inside another', chapter: C + 'Structs', language: L, xp: 30,
    brief: 'A struct can hold another struct as one of its own members. Declare a `struct` called `Date` with an `int` member named `day`, and a `struct` called `Event` that holds a `struct Date` member named `when`, then print the day of an `Event` named `event` with `printf`.',
    solution: "#include <stdio.h>\n\nstruct Date { int day; };\nstruct Event { struct Date when; };\n\nint main(void) {\n    struct Event event = {.when = {.day = 15}};\n    printf(\"%d\\n\", event.when.day);\n    return 0;\n}",
    words: ['struct', 'Date', 'day', 'Event', 'when', 'printf'],
    shapes: ['struct\\s+Date\\s*\\{', 'struct\\s+Event\\s*\\{', 'event\\.when\\.day']
  }),
  exercise({
    id: 'c-30-enum', title: 'Name a set of choices with an enum', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'An `enum` gives names to a list of whole numbers. Declare an `enum` called `Color` with the members `RED`, `GREEN` and `BLUE`, then declare a `Color` named `favorite` set to `GREEN` and print it with `printf`.',
    solution: "#include <stdio.h>\n\nenum Color { RED, GREEN, BLUE };\n\nint main(void) {\n    enum Color favorite = GREEN;\n    printf(\"%d\\n\", favorite);\n    return 0;\n}",
    words: ['enum', 'Color', 'RED', 'GREEN', 'BLUE', 'printf'],
    shapes: ['enum\\s+Color\\s*\\{', 'GREEN']
  }),

  /* -- C · Memory --------------------------------------------------- */
  exercise({
    id: 'c-31-malloc-free', title: 'Take memory and give it back', chapter: C + 'Memory', language: L, xp: 25,
    brief: 'The `malloc` function asks the system for a block of memory and `free` hands that block back again. Use `malloc` to reserve room for 10 `int` values, keep the pointer in an `int *` named `data`, and release the block with `free` when the work is done.',
    solution: "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *data = malloc(10 * sizeof *data);\n    if (data == NULL) {\n        return 1;\n    }\n    data[0] = 42;\n    printf(\"%d\\n\", data[0]);\n    free(data);\n    return 0;\n}",
    words: ['malloc', 'free', 'int'],
    shapes: ['malloc\\s*\\(', 'free\\s*\\(', 'int\\s*\\*\\s*data']
  }),
  exercise({
    id: 'c-32-calloc', title: 'Start memory cleared with calloc', chapter: C + 'Memory', language: L, xp: 25,
    brief: 'The `calloc` function asks for a block of memory and sets every byte of it to zero for you. Use `calloc` to reserve room for 5 `int` values, keep the pointer in an `int *` named `numbers`, and release the block with `free` at the end.',
    solution: "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *numbers = calloc(5, sizeof *numbers);\n    if (numbers == NULL) {\n        return 1;\n    }\n    printf(\"%d\\n\", numbers[0]);\n    free(numbers);\n    return 0;\n}",
    words: ['calloc', 'free', 'int'],
    shapes: ['calloc\\s*\\(', 'free\\s*\\(', 'int\\s*\\*\\s*numbers'],
    avoid: ['malloc\\s*\\(']
  }),

  /* -- C++ · Basics ------------------------------------------------ */
  exercise({
    id: 'c-33-namespace', title: 'Give your code its own name', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'A `namespace` keeps your names apart from everyone else\'s. Declare a `namespace` called `math` and put a function inside it called `add` that takes two `int` values and returns their sum.',
    solution: "namespace math {\nint add(int a, int b) {\n    return a + b;\n}\n}",
    words: ["namespace","int","add","return"],
    shapes: ['namespace\\s+math\\s*\\{', 'int\\s+add\\s*\\(']
  }),
  exercise({
    id: 'c-34-std-string', title: 'Hold text in a value', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'In C++ a `std::string` holds text and knows its own length without any extra work. Declare a `std::string` named `greeting` holding "Hello", then print its length with `std::cout` using the `size` method.',
    solution: "#include <iostream>\n#include <string>\n\nint main() {\n    std::string greeting = \"Hello\";\n    std::cout << greeting.size() << '\\n';\n    return 0;\n}",
    words: ['std', 'string', 'cout'],
    shapes: ['std::string\\s+greeting\\s*=', 'std::cout\\s*<<']
  }),
  exercise({
    id: 'c-35-cout', title: 'Write to the output', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'C++ prints with `std::cout` and the `<<` operator. Declare an `int` named `answer` holding 42, print the text "Hello C++" with `std::cout`, and then print the value of `answer` with `std::cout` as well.',
    solution: "#include <iostream>\n\nint main() {\n    int answer = 42;\n    std::cout << \"Hello C++\\n\";\n    std::cout << answer << '\\n';\n    return 0;\n}",
    words: ['std', 'cout', 'int', 'answer'],
    shapes: ['std::cout\\s*<<', 'int\\s+answer\\s*=\\s*42']
  }),
  exercise({
    id: 'c-36-class-vector', title: 'Bundle data and items together', chapter: P + 'Basics', language: X, xp: 30,
    brief: 'A C++ `class` holds its own data, and a `std::vector` holds a list of items that can grow. Write a `class` called `Bag` with a `std::vector<int>` member named `items` and a constructor that pushes one value into `items`.',
    solution: "#include <vector>\n\nclass Bag {\npublic:\n    explicit Bag(int value) {\n        items.push_back(value);\n    }\n\nprivate:\n    std::vector<int> items;\n};",
    words: ['class', 'std', 'vector', 'int'],
    shapes: ['class\\s+Bag\\s*\\{', 'std::vector<\\s*int\\s*>']
  })
];

await writeTrack('c', exercises);
