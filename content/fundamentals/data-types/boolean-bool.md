---
title: Boolean (bool)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A `bool` can hold only two values: `true` or `false`. It answers a yes or no question.

## Think of a light switch

A switch is either on or off, with nothing in between. A `bool` is that: it is on (`true`) or off (`false`). Booleans are named after George Boole, who studied this kind of two-state logic.

## Where they come from

You will rarely type `true` or `false` directly. Most of the time a `bool` is the **result of a comparison**:

- `age >= 18` is `true` if the age is 18 or more, otherwise `false`.
- `score == 100` is `true` only when the score is exactly 100.

Programs use these answers to make decisions, such as "if the user is an adult, show this page".

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 20;
    bool isAdult = age >= 18;       // the comparison gives true or false

    cout << isAdult << endl;                 // 1
    cout << boolalpha << isAdult << endl;    // true
    return 0;
}
```

It prints `1`, then `true`.

## Why 1 and not true?

Inside the computer, `true` is stored as `1` and `false` as `0`. By default `cout` shows those numbers. Adding `boolalpha` tells `cout` to show the words instead. Both are the same value, only shown differently.

## A useful trick

In C++, any number can also act as a boolean: `0` counts as `false`, and every other number counts as `true`. You will see this in the topics about conditions. For now, remember that `0` means false.

## Good to know

- **Name them like a question.** `isAdult`, `hasPassed` and `isEmpty` read naturally.
- A `bool` is small. It takes just 1 byte.

## Common mistakes

- **Using one `=` instead of two** in a comparison. `age = 18` stores 18 into `age`. `age == 18` asks whether it is 18.
- **Writing `True` or `FALSE`.** C++ is case sensitive, so use `true` and `false`.

## Check yourself

If `int x = 5;`, what is the value of `bool b = x > 10;`? Would it print as `0` or `1`?
