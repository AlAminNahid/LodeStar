---
title: Introduction to functions
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A function is a named block of code that does one job. You write it once, give it a name, and then use that name whenever you need the job done.

## Think of a recipe card

A recipe card has a title ("Pancakes") and a list of steps. When you want pancakes, you do not rewrite the steps. You just say "make pancakes" and follow the card. A function is a recipe card for your program. Using it is called **calling** it.

## Why we need functions

- **Reuse.** Write the code once, and use it as many times as you like.
- **Organization.** A big program becomes a set of small, named jobs, which is much easier to read.
- **Fixing in one place.** If something is wrong, you correct it in one function, and every call benefits.
- **Easier testing.** You can check a small function by itself.

You have already used a function without knowing. `main` is one. It is the function the computer calls to start your program.

## The parts of a function

```cpp
int square(int n) {
    return n * n;
}
```

- **`int`** is the return type: what kind of value the function hands back.
- **`square`** is the name. Choose one that says what it does.
- **`(int n)`** is the list of parameters: the inputs the function needs. The next topic covers them.
- **`{ ... }`** is the body: the steps it performs.
- **`return n * n;`** sends a value back to whoever called the function, and ends the function.

If a function does a job but has nothing to give back, its return type is `void`, which you met in the data types group.

## An example

```cpp
#include <iostream>
using namespace std;

void greet() {                     // does a job, returns nothing
    cout << "Hello!" << endl;
}

int square(int n) {                // gives a number back
    return n * n;
}

int main() {
    greet();                       // call it: prints Hello!
    greet();                       // call it again: prints Hello!
    cout << square(5) << endl;     // call it: 25
    return 0;
}
```

It prints `Hello!` twice, then `25`. We wrote `greet` once and used it twice.

## What happens when you call one

1. The program **pauses** where it is, and jumps into the function.
2. It runs the function's steps.
3. When the function finishes, the program **jumps back** to the line after the call, and carries on. If the function returned a value, that value takes the place of the call.

## Order matters

The computer reads from top to bottom, so a function has to be known **before** you use it. You can either write the function above `main`, as we did, or put a short line at the top that announces it, called a **prototype**:

```cpp
int square(int n);          // prototype: "this function exists"

int main() {
    cout << square(5);      // fine: the computer knows square already
}

int square(int n) {         // the full function can come later
    return n * n;
}
```

## Common mistakes

- **Defining a function but never calling it.** Writing it does not run it.
- **Calling a function before it is defined or announced.** The compiler says it does not know the name.
- **Forgetting `return`** in a function that should give back a value.
- **Forgetting the brackets** when calling. `greet;` does nothing, but `greet();` calls it.

## Check yourself

Write a function called `double_it` that takes a whole number and returns twice its value. How would you call it to print the double of 21?
