---
title: Function parameters
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Parameters are the inputs of a function. They let the same function work on different values each time you call it.

## Think of a vending machine slot

A coffee machine has a slot where you choose "how many sugars?". The machine always does the same job, but the choice you give it changes the result. Parameters are those slots. You hand the function the values it needs.

## Parameters and arguments

These two words are easy to mix up:

- A **parameter** is the variable in the function's definition. It is the empty slot: `int a`.
- An **argument** is the real value you put in when you call it. It is what you place in the slot: `3`.

```cpp
int add(int a, int b) {      // a and b are parameters
    return a + b;
}

add(2, 3);                   // 2 and 3 are arguments
```

When the call runs, `a` becomes `2` and `b` becomes `3`.

## Rules to remember

- **Separate several parameters with commas.** Each one needs its own type: `int a, int b`, and not `int a, b`.
- **Order matters.** The first argument goes into the first parameter, the second into the second.
- **The count must match.** `add(2)` is an error when the function expects two values.
- **Types are converted if possible.** Giving a `double` to an `int` parameter works, but the decimal part is cut off, as in the type conversion topic.

## Pass by value: the function gets a copy

By default, C++ gives the function a **copy** of the argument. If the function changes its parameter, the original is untouched. It is like handing someone a photocopy of a page: they can scribble on it, and your original stays clean.

## Pass by reference: the function gets the original

If you want the function to change the original variable, put an `&` after the type. The parameter then becomes another name for the same variable, not a copy. This is called **passing by reference**.

## An example

```cpp
#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

void addOneToCopy(int x) {        // by value: x is a copy
    x = x + 1;
}

void addOneToOriginal(int& x) {   // by reference: x is the real variable
    x = x + 1;
}

int main() {
    cout << add(2, 3) << endl;    // 5

    int n = 5;
    addOneToCopy(n);
    cout << n << endl;            // 5  (the original did not change)

    addOneToOriginal(n);
    cout << n << endl;            // 6  (the original changed)
    return 0;
}
```

It prints `5`, `5` and `6`. The first function changed only its own copy. The second changed `n` itself.

## When to use which

- **By value** is the normal choice. It is safe, because the function cannot change your data by accident.
- **By reference (`&`)** is for when the function must change the original, such as swapping two variables, or when passing something big, so that copying is avoided.

## Common mistakes

- **Expecting a normal parameter to change the original.** It only changes the copy.
- **Mixing up the order** of arguments, for example `divide(2, 10)` instead of `divide(10, 2)`.
- **Passing the wrong number of arguments.**

## Check yourself

If you call `addOneToCopy(n)` and then print `n`, why is it unchanged? What single character would make the function change `n` for real?
