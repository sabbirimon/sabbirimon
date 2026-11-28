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
    words: ['int', 'main', 'printf'],
    shapes: ['#include\\s*<stdio\\.h>', 'int\\s+main\\s*\\(\\s*void\\s*\\)', 'printf\\s*\\(']
  }),
  exercise({
    id: 'c-02-variables', title: 'Declare your first variables', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A variable is declared by writing its type and then its name. Declare an `int` named `age` holding 30 and a `double` named `price` holding 19.99, then print both of them with `printf`.',
    words: ['int', 'double', 'age', 'price', 'printf'],
    shapes: ['int\\s+age\\s*=\\s*30', 'double\\s+price\\s*=\\s*19\\.99']
  }),
  exercise({
    id: 'c-03-const', title: 'Fix a value in place', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'The `const` keyword stops a value from changing after it is set. Declare a `const int` named `MAX` holding 100, and print that value with `printf` so the number is on the screen.',
    words: ['const', 'int', 'MAX', 'printf'],
    shapes: ['const\\s+int\\s+MAX\\s*=\\s*100']
  }),
  exercise({
    id: 'c-04-float-and-double', title: 'Hold a number with a fraction', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'C has two ways to hold a number that has a fraction in it. Declare a `float` named `ratio` holding 0.5 and a `double` named `precise` holding 3.14159, then print both values with `printf`.',
    words: ['float', 'double', 'ratio', 'precise', 'printf'],
    shapes: ['float\\s+ratio\\s*=\\s*0\\.5', 'double\\s+precise\\s*=']
  }),
  exercise({
    id: 'c-05-scanf', title: 'Read a value from the keyboard', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'The `scanf` function reads what the learner types in. Declare an `int` named `count`, read a number into it with `scanf` using the `%d` format and the address of `count`, then print the value with `printf`.',
    words: ['int', 'count', 'scanf', 'printf'],
    shapes: ['scanf\\s*\\(\\s*"%d"', 'scanf\\s*\\(\\s*&\\s*\\w+'],
    avoid: ['scanf\\s*\\(\\s*count\\s*\\)\\s*;']
  }),
  exercise({
    id: 'c-06-if-else', title: 'Choose between two paths', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'An `if` runs its block only when the condition holds, and `else` covers the case where it does not. Write an `if` that prints "Pass" when an `int` named `score` is at least 50, and an `else` that prints "Fail".',
    words: ['if', 'else', 'score', 'Pass', 'Fail'],
    shapes: ['if\\s*\\(', 'else\\s*\\{']
  }),
  exercise({
    id: 'c-07-switch', title: 'Match a value with switch', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `switch` sends one value down to the `case` that matches it. Write a `switch` on an `int` named `day` with a `case 1` that prints "Monday" and a `default` that prints "Unknown".',
    words: ['switch', 'case', 'default', 'day'],
    shapes: ['switch\\s*\\(', 'case\\s+1\\s*:']
  }),
  exercise({
    id: 'c-08-while', title: 'Repeat with a while loop', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `while` loop runs as long as its condition holds. Write a `while` loop that counts an `int` named `i` from 1 up to 5, printing each value with `printf` as the loop turns over.',
    words: ['while', 'int', 'i', 'printf'],
    shapes: ['while\\s*\\(']
  }),
  exercise({
    id: 'c-09-for', title: 'Repeat with a for loop', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `for` loop keeps the start, the condition and the step together in one place. Write a `for` loop that starts an `int` counter at 1 and prints the numbers from 1 to 5 with `printf`.',
    words: ['for', 'printf'],
    shapes: ['for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*1']
  }),
  exercise({
    id: 'c-10-do-while', title: 'Repeat at least once with do-while', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `do-while` loop runs its body before it checks the condition, so the body always runs at least one time. Write a `do-while` loop that prints the text "At least once" with `printf`.',
    words: ['do', 'while', 'printf'],
    shapes: ['do\\s*\\{', 'while\\s*\\(']
  }),
  exercise({
    id: 'c-11-break-continue', title: 'Stop and skip with break and continue', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'The `break` statement leaves a loop early and `continue` skips straight to the next turn of it. Write a `for` loop over an `int` named `i` that uses `continue` for the even numbers and `break` when `i` reaches 10.',
    words: ['for', 'break', 'continue', 'i'],
    shapes: ['break\\s*;', 'continue\\s*;']
  }),
  exercise({
    id: 'c-12-function-return', title: 'Write a function that returns a value', chapter: C + 'Basics', language: L, xp: 25,
    brief: 'A function has a return type and hands a value back with `return`. Write an `int` function called `square` that takes an `int` named `n` and returns `n` multiplied by itself.',
    words: ['int', 'square', 'return', 'n'],
    shapes: ['int\\s+square\\s*\\(\\s*int\\s+\\w+', 'return\\s+']
  }),
  exercise({
    id: 'c-13-function-parameters', title: 'Pass values into a function', chapter: C + 'Basics', language: L, xp: 25,
    brief: 'A function takes its work in as parameters. Write a `double` function called `average` that takes two `double` parameters and returns the average of the two numbers it was given.',
    words: ['double', 'average', 'return'],
    shapes: ['double\\s+average\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+']
  }),
  exercise({
    id: 'c-14-void-function', title: 'Write a function that gives nothing back', chapter: C + 'Basics', language: L, xp: 20,
    brief: 'A `void` function does its work and hands nothing back to the caller. Write a `void` function called `greet` that takes a `char` array named `name` and prints it with `printf`.',
    words: ['void', 'greet', 'char', 'printf'],
    shapes: ['void\\s+greet\\s*\\(\\s*char\\s+\\w+\\s*\\[\\s*\\]']
  }),

  /* -- C · Arrays and strings --------------------------------------- */
  exercise({
    id: 'c-15-array-declaration', title: 'Declare an array and read one of its items', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'An array holds a fixed number of values of one type, and each item is reached by its index. Declare an `int` array named `scores` with 5 elements, set the third one to 30, and print that item with `printf`.',
    words: ['int', 'scores', 'printf'],
    shapes: ['int\\s+scores\\s*\\[\\s*5\\s*\\]', 'scores\\s*\\[\\s*2\\s*\\]']
  }),
  exercise({
    id: 'c-16-sizeof', title: 'Ask how much space a type takes', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'The `sizeof` operator gives the size of a type in bytes. Use `sizeof` on the type `int` and on the type `double`, and print both of the sizes with `printf` so the numbers show up on the screen.',
    words: ['sizeof', 'printf', 'int', 'double'],
    shapes: ['sizeof\\s*\\(\\s*int\\s*\\)', 'sizeof\\s*\\(\\s*double\\s*\\)']
  }),
  exercise({
    id: 'c-17-char-string', title: 'Hold a string in a char array', chapter: C + 'Arrays and strings', language: L, xp: 20,
    brief: 'A string in C is a `char` array that ends with a null byte. Declare a `char` array named `name` holding the text "Sara", print it with `printf`, and then print its length with `strlen` from the string header.',
    words: ['char', 'name', 'printf', 'strlen'],
    shapes: ['char\\s+name\\s*\\[\\s*\\]\\s*=', 'strlen\\s*\\(']
  }),
  exercise({
    id: 'c-18-string-functions', title: 'Copy and compare strings', chapter: C + 'Arrays and strings', language: L, xp: 25,
    brief: 'The `strcpy` function copies one string into another and `strcmp` compares two of them. Declare two `char` arrays named `first` and `second`, copy `first` into `second` with `strcpy`, then compare them with `strcmp` and print the result.',
    words: ['char', 'first', 'second', 'strcpy', 'strcmp', 'printf'],
    shapes: ['strcpy\\s*\\(', 'strcmp\\s*\\(']
  }),
  exercise({
    id: 'c-19-two-dimensional-array', title: 'Make a two-dimensional array', chapter: C + 'Arrays and strings', language: L, xp: 25,
    brief: 'A two-dimensional array holds a grid of values, and it needs two indexes. Declare an `int` array named `grid` with 3 rows and 3 columns, set the cell in row 1 column 2, and print that cell with `printf`.',
    words: ['int', 'grid', 'printf'],
    shapes: ['int\\s+grid\\s*\\[\\s*3\\s*\\]\\s*\\[\\s*3\\s*\\]', 'grid\\s*\\[\\s*1\\s*\\]\\s*\\[\\s*2\\s*\\]']
  }),

  /* -- C · Pointers ------------------------------------------------ */
  exercise({
    id: 'c-20-pointer-declaration', title: 'Declare a pointer', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'A pointer variable holds the address of another variable. Declare an `int` named `value` holding 42 and an `int` pointer named `ptr` that points at it, using the address-of operator `&` to get that address.',
    words: ['int', 'value', 'ptr'],
    shapes: ['int\\s*\\*\\s*ptr\\s*=', '&\\s*value'],
    avoid: ['int\\s+ptr\\s*=']
  }),
  exercise({
    id: 'c-21-address-of', title: 'Take the address of a variable', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'The `&` operator gives the address of a variable rather than its value. Declare an `int` named `count` holding 7, then print the address of `count` with `printf` using the `&` operator inside the call.',
    words: ['int', 'count', 'printf'],
    shapes: ['&\\s*count', 'printf\\s*\\(']
  }),
  exercise({
    id: 'c-22-dereference', title: 'Read through a pointer', chapter: C + 'Pointers', language: L, xp: 20,
    brief: 'The `*` operator in front of a pointer reads the value that the pointer points at. Declare an `int` named `number` holding 25, an `int` pointer named `p` set to the address of `number`, and print the value behind `p` with `printf`.',
    words: ['int', 'number', 'printf'],
    shapes: ['int\\s*\\*\\s*p\\s*=', 'printf\\s*\\(\\s*\\*\\s*p\\s*\\)']
  }),
  exercise({
    id: 'c-23-pointer-arithmetic', title: 'Move a pointer along an array', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'Adding a number to a pointer moves it along to another item of the array. Declare an `int` array named `values` with 3 elements, an `int` pointer named `p` set to the start of `values`, and print the second item through the pointer with `printf`.',
    words: ['int', 'values', 'printf'],
    shapes: ['int\\s*\\*\\s*p\\s*=', '\\*\\s*\\(\\s*p\\s*\\+\\s*1\\s*\\)']
  }),
  exercise({
    id: 'c-24-pointer-to-array', title: 'Point at an array', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A pointer can point at the first item of an array, and the items are then reached by their index. Declare an `int` array named `row` with 3 elements, an `int` pointer named `p` set to the start of `row`, and print the second item through `p` with `printf`.',
    words: ['int', 'row', 'printf'],
    shapes: ['int\\s*\\*\\s*p\\s*=\\s*row', 'p\\s*\\[\\s*1\\s*\\]']
  }),
  exercise({
    id: 'c-25-pointer-parameter', title: 'Take a pointer as a parameter', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A function can take a pointer so that it is able to change the variable of the caller. Write a `void` function called `doubleIt` that takes an `int` pointer named `n` and doubles the value it points at, then call it with the address of an `int` named `value`.',
    words: ['void', 'doubleIt', 'int', 'value'],
    shapes: ['void\\s+doubleIt\\s*\\(\\s*int\\s*\\*\\s*\\w+', '&\\s*value']
  }),
  exercise({
    id: 'c-26-null-void-pointer', title: 'Handle a pointer that points at nothing', chapter: C + 'Pointers', language: L, xp: 25,
    brief: 'A pointer that points at nothing is written `NULL`, and a `void *` points at memory of any type at all. Write a function called `isNull` that takes a `void *` pointer named `p` and returns whether `p` equals `NULL`.',
    words: ['void', 'NULL', 'isNull', 'return'],
    shapes: ['void\\s*\\*\\s*p', 'p\\s*==\\s*NULL']
  }),

  /* -- C · Structs ------------------------------------------------- */
  exercise({
    id: 'c-27-struct-and-union', title: 'Group values in a struct and a union', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'A `struct` holds several values of different types under one name, while a `union` keeps the same members but shares one block of memory. Declare a `struct` called `Point` with an `int` member named `x` and an `int` member named `y`, and a `union` called `PointValue` with a `double` member named `number`.',
    words: ['struct', 'union', 'Point', 'PointValue', 'x', 'y', 'number'],
    shapes: ['struct\\s+Point\\s*\\{', 'union\\s+PointValue\\s*\\{']
  }),
  exercise({
    id: 'c-28-typedef', title: 'Give a struct a shorter name', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'A `typedef` gives a type a shorter name so that the rest of the code reads better. Use `typedef` on a `struct` called `Point` that has an `int` member named `x`, then declare a `Point` named `origin` and print the `x` member with `printf`.',
    words: ['typedef', 'struct', 'Point', 'origin', 'printf'],
    shapes: ['typedef\\s+struct\\s+\\w+', 'struct\\s+Point\\s*\\{']
  }),
  exercise({
    id: 'c-29-nested-struct', title: 'Put one struct inside another', chapter: C + 'Structs', language: L, xp: 30,
    brief: 'A struct can hold another struct as one of its own members. Declare a `struct` called `Date` with an `int` member named `day`, and a `struct` called `Event` that holds a `struct Date` member named `when`, then print the day of an `Event` named `event` with `printf`.',
    words: ['struct', 'Date', 'day', 'Event', 'when', 'printf'],
    shapes: ['struct\\s+Date\\s*\\{', 'struct\\s+Event\\s*\\{', 'event\\.when\\.day']
  }),
  exercise({
    id: 'c-30-enum', title: 'Name a set of choices with an enum', chapter: C + 'Structs', language: L, xp: 25,
    brief: 'An `enum` gives names to a list of whole numbers. Declare an `enum` called `Color` with the members `RED`, `GREEN` and `BLUE`, then declare a `Color` named `favorite` set to `GREEN` and print it with `printf`.',
    words: ['enum', 'Color', 'RED', 'GREEN', 'BLUE', 'printf'],
    shapes: ['enum\\s+Color\\s*\\{', 'GREEN']
  }),

  /* -- C · Memory --------------------------------------------------- */
  exercise({
    id: 'c-31-malloc-free', title: 'Take memory and give it back', chapter: C + 'Memory', language: L, xp: 25,
    brief: 'The `malloc` function asks the system for a block of memory and `free` hands that block back again. Use `malloc` to reserve room for 10 `int` values, keep the pointer in an `int *` named `data`, and release the block with `free` when the work is done.',
    words: ['malloc', 'free', 'int'],
    shapes: ['malloc\\s*\\(', 'free\\s*\\(', 'int\\s*\\*\\s*data']
  }),
  exercise({
    id: 'c-32-calloc', title: 'Start memory cleared with calloc', chapter: C + 'Memory', language: L, xp: 25,
    brief: 'The `calloc` function asks for a block of memory and sets every byte of it to zero for you. Use `calloc` to reserve room for 5 `int` values, keep the pointer in an `int *` named `numbers`, and release the block with `free` at the end.',
    words: ['calloc', 'free', 'int'],
    shapes: ['calloc\\s*\\(', 'free\\s*\\(', 'int\\s*\\*\\s*numbers'],
    avoid: ['malloc\\s*\\(']
  }),

  /* -- C++ · Basics ------------------------------------------------ */
  exercise({
    id: 'c-33-namespace', title: 'Give your code its own name', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'A `namespace` keeps your names apart from everyone else\'s. Declare a `namespace` called `math` and put a function inside it called `add` that takes two `int` values and returns their sum.',
    words: ['namespace', 'std', 'int', 'add', 'return'],
    shapes: ['namespace\\s+math\\s*\\{', 'int\\s+add\\s*\\(']
  }),
  exercise({
    id: 'c-34-std-string', title: 'Hold text in a value', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'In C++ a `std::string` holds text and knows its own length without any extra work. Declare a `std::string` named `greeting` holding "Hello", then print its length with `std::cout` using the `size` method.',
    words: ['std', 'string', 'cout'],
    shapes: ['std::string\\s+greeting\\s*=', 'std::cout\\s*<<']
  }),
  exercise({
    id: 'c-35-cout', title: 'Write to the output', chapter: P + 'Basics', language: X, xp: 20,
    brief: 'C++ prints with `std::cout` and the `<<` operator. Declare an `int` named `answer` holding 42, print the text "Hello C++" with `std::cout`, and then print the value of `answer` with `std::cout` as well.',
    words: ['std', 'cout', 'int', 'answer'],
    shapes: ['std::cout\\s*<<', 'int\\s+answer\\s*=\\s*42']
  }),
  exercise({
    id: 'c-36-class-vector', title: 'Bundle data and items together', chapter: P + 'Basics', language: X, xp: 30,
    brief: 'A C++ `class` holds its own data, and a `std::vector` holds a list of items that can grow. Write a `class` called `Bag` with a `std::vector<int>` member named `items` and a constructor that pushes one value into `items`.',
    words: ['class', 'std', 'vector', 'int'],
    shapes: ['class\\s+Bag\\s*\\{', 'std::vector<\\s*int\\s*>']
  })
];

await writeTrack('c', exercises);
