---
title: Narrowing and widening conversion
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Conversions go in two directions. **Widening** goes from a smaller type to a bigger one, and it is safe. **Narrowing** goes from a bigger type to a smaller one, and it can lose information.

## Think of pouring water

Pour a small cup of water into a large jug, and it all fits. That is widening. Now pour a large jug into a small cup. Some of it spills. That is narrowing. The only difference is whether the new container is big enough.

## Widening: safe

The value always fits in the new type, so nothing is lost:

- `int` to `long long`
- `int` to `double`
- `float` to `double`
- `char` to `int`

## Narrowing: risky

The new type might be too small, so something can be lost:

- `double` to `int`: the decimal part is cut off.
- `int` to `short`: a big number may not fit.
- `long long` to `int`: a big number may not fit.
- `int` to `char`: a big number may not fit.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int small = 42;
    long long big = small;      // widening: safe
    double d = small;           // widening: 42 becomes 42.0
    cout << big << " " << d << endl;         // 42 42

    double pi = 3.99;
    int cut = pi;               // narrowing: the .99 is lost
    cout << cut << endl;                     // 3

    int large = 70000;
    short tiny = large;         // narrowing: 70000 does not fit in a short
    cout << tiny << endl;                    // 4464 (on most computers)
    return 0;
}
```

It prints `42 42`, then `3`, then `4464`. The first line is fine. The second lost its decimals. The third printed a number that has nothing to do with `70000`, because it did not fit.

## The danger

C++ lets you do narrowing without complaint, and often without any warning. The program carries on with a wrong value, and you may not notice until much later. That makes it a sneaky kind of bug.

## A safety net: curly brackets

If you initialize with curly brackets, C++ refuses narrowing and gives an error instead of quietly losing data:

```cpp
int a = 3.9;      // allowed: stores 3, silently
int b{3.9};       // error: narrowing is not allowed here
```

The error is annoying for a moment, but it is much better than a hidden bug.

## What to do

- **Prefer widening.** Pick a type big enough for the values you expect.
- **Do narrowing on purpose.** If you really want the whole part of a decimal, use `static_cast<int>(...)` so it is clear to the reader.
- **Check your ranges.** Before putting a big number into a small type, make sure it fits.
- **Use `{ }` when you initialize** to let the compiler catch accidents.

## Common mistakes

- **Not noticing a narrowing.** A `double` stored in an `int` just drops the decimals.
- **Assuming rounding.** Narrowing cuts. It never rounds.

## Check yourself

Which of these is widening and which is narrowing? `long long x = 5;` and `int y = 9.7;`. What does `y` hold?
