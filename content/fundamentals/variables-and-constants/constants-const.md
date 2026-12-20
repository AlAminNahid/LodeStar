---
title: Constants (const)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A constant is a named value that cannot change after you set it. In C++ you make one by putting the word `const` in front of a variable.

## Think of a fixed rule

Your date of birth, the number of days in a week and the value of pi never change. You would not want your program to change them by accident either. A constant is a way of saying to the computer: "this value is fixed, and stop me if I ever try to change it."

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14159;      // a constant: it cannot change

    double radius = 2;
    double area = PI * radius * radius;
    cout << area << endl;           // prints 12.5664

    // PI = 3;                      // error: PI is const, so it cannot be changed
    return 0;
}
```

The program prints `12.5664`. If you remove the `//` from the line `PI = 3;`, the program will refuse to compile. That is the point: the computer catches the mistake for you, before the program ever runs.

## Rules

- **Give it a value straight away.** A constant has to be initialized when you declare it, because you cannot assign to it afterwards.
- **You cannot change it later.** Any attempt is a compile error.
- **Name it clearly.** Many programmers write constants in capital letters, like `PI` or `MAX_SCORE`, so they stand out. That is a habit, not a rule.

## Why use constants

- **They explain the number.** Compare `price * 0.15` with `price * TAX_RATE`. The second tells you what the number means.
- **They are easy to update.** If the tax rate changes, you change it in one place, not in twenty.
- **They prevent accidents.** You cannot overwrite a value that should never change.

A random number written straight into the code, like `0.15`, with no explanation, is called a *magic number*. Constants are the cure for magic numbers.

## Good to know

C++ also has a keyword called `constexpr`, which is used for values known before the program runs. You do not need it yet. `const` is enough for now.

## Common mistakes

- **Declaring a constant without a value.** `const int MAX;` is an error.
- **Using a plain variable** for something that should never change, and then changing it by accident.

## Check yourself

You are writing a shop program, and the tax rate is 15%. Write the line that makes it a constant, and say why that is better than typing `0.15` in several places.
