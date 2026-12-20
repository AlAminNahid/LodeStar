---
title: Type modifiers (short, long, signed, unsigned)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Type modifiers are words you put in front of a basic type to change its size or what range of numbers it can hold. They let you pick the right tool for the job.

## Think of cup sizes

A drink comes in small, regular and large cups. It is still the same drink, but the cup holds a different amount. `short`, `int` and `long long` are the same kind of thing: all whole numbers, in different sizes.

## The size modifiers

These change how large the number can be:

- **`short`** is a smaller whole number. It is usually 2 bytes, with a range of about -32,000 to +32,000.
- **`int`** is the normal size. It is usually 4 bytes, with a range of about -2.1 billion to +2.1 billion.
- **`long long`** is a very large whole number. It is usually 8 bytes, with a range of about -9 quintillion to +9 quintillion.

There is also plain `long`, but its size changes between systems, so `long long` is the safer choice when you need a big number.

## The sign modifiers

These decide whether a number can be negative:

- **`signed`** means it can be negative or positive. This is the default, so you rarely write it.
- **`unsigned`** means it can only be zero or positive. In return, it can hold twice as high a number, because it does not spend space on negatives.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    short small = 100;
    long long big = 3000000000LL;    // too big for a normal int, so use long long
    unsigned int items = 5;          // a count can never be negative

    cout << small << endl;           // 100
    cout << big << endl;             // 3000000000
    cout << items << endl;           // 5

    unsigned int zero = 0;
    cout << zero - 1 << endl;        // 4294967295  (it wraps around!)
    return 0;
}
```

The last line is a famous surprise. An `unsigned` number cannot go below zero, so taking 1 away from 0 does not give `-1`. It wraps around to the very largest value, `4294967295`. This is a common source of bugs.

## How to choose

- **Not sure? Use `int`** for whole numbers and `double` for decimals.
- **Need a very big number?** Use `long long`.
- **Counting something that cannot be negative?** `unsigned` can fit, but be careful with subtraction.
- **Saving memory** with `short` matters only in very large programs.

## Good to know

The exact sizes depend on the computer and compiler. The numbers above are the common ones. The next topic shows how to check them on your own computer.

## Common mistakes

- **Putting a number that is too big** into a smaller type. The result is wrong, and nothing warns you.
- **Subtracting with `unsigned`** and getting a huge number instead of a negative one.

## Check yourself

You want to store the population of the world, about 8 billion. Would an `int` be enough? Which type would you choose instead?
