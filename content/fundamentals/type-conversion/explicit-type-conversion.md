---
title: Explicit type conversion
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Explicit type conversion is when you tell C++ yourself to change a value from one type to another. It is also called **casting**. You do it when you want a conversion to happen, and you want it to be clear in the code.

## Think of ordering the translator

Last time, a translator stepped in on their own. This time, you say clearly: "please translate this to French." You are in charge of when and how it happens, and anyone reading the code can see it.

## How to write it

The recommended way in C++ is `static_cast`:

```cpp
static_cast<double>(total)
```

Read it as "treat `total` as a `double`". You put the type you want inside the angle brackets, and the value in the round brackets.

## An example

Here is the classic problem: finding an average of two whole numbers.

```cpp
#include <iostream>
using namespace std;

int main() {
    int total = 7;
    int count = 2;

    double bad = total / count;                        // 3, decimals lost
    double good = static_cast<double>(total) / count;  // 3.5

    cout << bad << endl;                // 3
    cout << good << endl;               // 3.5

    int cut = static_cast<int>(3.9);    // 3: it cuts, it does not round
    cout << cut << endl;                // 3

    cout << static_cast<int>('A') << endl;   // 65: the code of 'A'
    return 0;
}
```

It prints `3`, `3.5`, `3` and `65`.

## Why `good` works

In `static_cast<double>(total) / count`, the cast turns `total` into `7.0` **before** the division. Now one side is a decimal, so C++ does decimal division and gets `3.5`. In `bad`, the division happened first, with two `int` values, so the decimals were gone before the result was stored.

**Cast the value before you divide, not after.**

## Good to know

- **A cast does not change the variable.** `total` is still the `int` `7`. The cast makes a temporary converted copy for that one line.
- **It does not round.** `static_cast<int>(3.9)` gives `3`. It cuts off the decimal part.
- **There is an older style:** `(double)total`. It works, but `static_cast` is clearer and safer, so prefer it.

## When to use it

- When you need a decimal result from whole numbers.
- When you want the number code of a character, or the character for a number code.
- When you want to show the reader that a conversion is intentional.

## Common mistakes

- **Casting too late.** `static_cast<double>(total / count)` divides first, so it is still `3`.
- **Expecting rounding** when you cast a decimal to an `int`.
- **Casting just to silence a warning**, without thinking about whether data is lost.

## Check yourself

You have `int sum = 10;` and `int n = 4;`. Write the line that gives the average as `2.5`.
