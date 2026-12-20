---
title: Function concepts
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Once you know how to write and call functions, a few more ideas make them far more useful: returning early, using the same name for different jobs, default values and recursion.

## Return values

A function can send back only **one value**, using `return`. The moment `return` runs, the function ends, and any lines after it are skipped. This lets you leave early:

```cpp
int absolute(int n) {
    if (n < 0) {
        return -n;      // leaves here for negative numbers
    }
    return n;           // only reached for 0 and positive numbers
}
```

A function that returns a value must return on **every** path. If it can finish without returning, the result is unpredictable.

## Function overloading

You can give several functions the **same name**, as long as their parameters differ. C++ picks the right one by looking at the arguments. This is called **overloading**.

```cpp
int square(int n)       { return n * n; }
double square(double n) { return n * n; }
```

Calling `square(4)` uses the first, and `square(2.5)` uses the second. The functions must differ in the number or the types of their parameters. A different return type alone is not enough.

## Default arguments

You can give a parameter a **default value**, which is used when the caller leaves that argument out:

```cpp
void greet(string name, string greeting = "Hello") {
    cout << greeting << ", " << name << "!" << endl;
}
```

`greet("Ada")` uses the default and prints `Hello, Ada!`. `greet("Ada", "Hi")` prints `Hi, Ada!`. Parameters with defaults must come **last** in the list.

## Recursion

A function can call **itself**. This is called recursion. It is useful for jobs that can be broken into a smaller copy of the same job. Think of Russian nesting dolls: each doll contains a smaller one, until you reach the tiny last one.

Every recursive function needs two parts:

- **A base case:** the simplest situation, where it stops and gives an answer directly.
- **A recursive case:** where it calls itself with a smaller problem.

The factorial of a number (like `5! = 5 × 4 × 3 × 2 × 1`) is the classic example:

```cpp
int factorial(int n) {
    if (n <= 1) {
        return 1;                   // base case: stop here
    }
    return n * factorial(n - 1);    // recursive case: a smaller problem
}
```

For `factorial(3)`, it works like this: `3 * factorial(2)`, then `2 * factorial(1)`, and `factorial(1)` is `1`. So the answer builds back up as `3 * 2 * 1 = 6`.

If you forget the base case, the function calls itself forever, until the program crashes.

## All of them together

```cpp
#include <iostream>
#include <string>
using namespace std;

int square(int n)       { return n * n; }
double square(double n) { return n * n; }

void greet(string name, string greeting = "Hello") {
    cout << greeting << ", " << name << "!" << endl;
}

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    cout << square(4) << endl;          // 16
    cout << square(2.5) << endl;        // 6.25
    greet("Ada");                       // Hello, Ada!
    greet("Ada", "Hi");                 // Hi, Ada!
    cout << factorial(5) << endl;       // 120
    return 0;
}
```

## Writing good functions

- **One job each.** If you struggle to name it, it probably does too much.
- **A clear name,** usually a verb: `calculateTotal`, `printReport`.
- **Keep them short.** A function you can read at a glance is easy to trust.

## Common mistakes

- **Recursion with no base case.**
- **Putting a default argument before a parameter without one.**
- **Overloading by return type only.**
- **Forgetting that `return` ends the function.**

## Check yourself

What does `factorial(4)` give? Write out the multiplications the way we did for `factorial(3)`.
