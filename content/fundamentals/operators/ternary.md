---
title: Ternary operator
reviewed: 2026-12-20
reviewEveryMonths: 12
---

The ternary operator is a short way to choose between two values, depending on a condition. It is the only operator that takes **three** parts, which is where the name comes from.

## Think of a quick question

"If it is raining, take an umbrella, otherwise take sunglasses." One condition, and two possible answers. The ternary operator writes that in one line.

## How it looks

```cpp
condition ? valueIfTrue : valueIfFalse
```

Read the `?` as "then" and the `:` as "otherwise". If the condition is `true`, you get the first value. If it is `false`, you get the second.

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int score = 72;
    string result = (score >= 50) ? "Pass" : "Fail";
    cout << result << endl;                  // Pass

    int a = 8, b = 3;
    int bigger = (a > b) ? a : b;            // pick the larger one
    cout << bigger << endl;                  // 8

    int age = 15;
    cout << (age >= 18 ? "Adult" : "Minor") << endl;   // Minor
    return 0;
}
```

It prints `Pass`, then `8`, then `Minor`.

## Why it is useful

It gives you a **value**, so you can use it right where you need it: in a variable, or inside `cout`. The longer way, with an `if` and an `else`, needs several lines and a separate variable. You will meet `if` and `else` in the next topic group. The ternary operator is a short version of the simplest kind.

## When to use it, and when not to

- **Use it** for a small, clear choice between two values.
- **Do not use it** when the choice is complicated. A long ternary is harder to read than an `if`.
- **Avoid nesting them.** A ternary inside another ternary is confusing, even to experienced programmers.

## Good to know

- Both possible values should be the same type, or at least types that can be converted to each other. Mixing a number and text is an error.
- Putting the condition in brackets, like `(score >= 50)`, makes it easier to read.

## Common mistakes

- **Forgetting the `:`** or the `?`.
- **Mixing types** in the two answers.
- **Cramming too much** into one line.

## Check yourself

Write one line that stores `"Even"` or `"Odd"` in a `string` called `kind`, depending on a whole number `n`. (Hint: you met `%` earlier.)
