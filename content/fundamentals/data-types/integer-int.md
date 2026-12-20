---
title: Integer (int)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An integer is a whole number, with no decimal point. In C++ the type for it is called `int`. Use it for anything you count: students in a class, items in a cart, a year.

## Think of counting objects

You can have 3 apples or 4 apples, but you cannot have 3.5 apples in a basket that holds whole apples. Whole numbers, including negative ones and zero, are what `int` is made for: `-7`, `0`, `42`, `2026`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int apples = 7;
    int people = 2;

    cout << apples + people << endl;   // 9
    cout << apples / people << endl;   // 3   (not 3.5!)
    cout << apples % people << endl;   // 1   (what is left over)
    return 0;
}
```

It prints `9`, then `3`, then `1`.

## The surprise: integer division

When you divide one `int` by another, C++ gives a whole number and throws away the rest. So `7 / 2` is `3`, not `3.5`. The leftover part can be found with `%`, called the **remainder** operator. `7 % 2` is `1`, because 7 is two groups of 2 with 1 left over.

If you need the decimal part, you must use a type that holds decimals. The next topic covers that.

## Limits

An `int` cannot hold any number. It has a fixed size, so it has a smallest and a largest value. On most computers an `int` holds numbers from about **-2.1 billion to +2.1 billion**. That is plenty for everyday counting, but not for something like the world population multiplied by a large number.

If a calculation goes past the largest value, the result is wrong, and the program gives you no warning. Later topics show how to pick a bigger type.

## Good to know

- Writing `5` in your code gives an `int`. Writing `5.0` gives a decimal.
- Writing a decimal into an `int` cuts it off: `int x = 3.9;` stores `3`. It does not round.

## Common mistakes

- **Expecting `7 / 2` to be `3.5`.** With two whole numbers, the answer is a whole number.
- **Using `int` for money or measurements** that need decimals.

## Check yourself

What do `10 / 3` and `10 % 3` give when both numbers are `int`?
