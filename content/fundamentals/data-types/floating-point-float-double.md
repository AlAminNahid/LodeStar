---
title: Floating-point (float, double)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Floating-point types store numbers that have a decimal part, like `3.14` or `0.5`. C++ has two main ones: `double` and `float`.

## Think of a ruler

A ruler measures lengths that are not whole: 12.5 cm, 3.75 cm. A whole-number type cannot hold those, but a floating-point type can. The name comes from the way the computer stores them: the decimal point can "float" to where it is needed.

## float and double

Both hold decimals. The difference is how precisely they do it:

- **`double`** is more accurate, with about 15 digits of precision, and uses 8 bytes.
- **`float`** is smaller, with about 6 or 7 digits of precision, and uses 4 bytes.

For most work, **use `double`**. It is the default choice. Use `float` only when you have a good reason, such as saving memory in a huge list of numbers.

## An example

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double price = 19.99;
    cout << price * 2 << endl;            // 39.98
    cout << 7 / 2.0 << endl;              // 3.5 (one decimal number makes the answer a decimal)

    float f = 1.0f / 3;                   // the f means "this is a float"
    double d = 1.0 / 3;
    cout << setprecision(10) << f << endl;   // 0.3333333433
    cout << setprecision(10) << d << endl;   // 0.3333333333
    return 0;
}
```

Look at the last two lines. Both are meant to be one third. The `double` is correct to 10 places, but the `float` goes wrong early. That is the cost of the smaller size.

## A thing to know: decimals are approximate

Computers store decimals in binary, and some simple decimals cannot be stored exactly. For example, `0.1 + 0.2` is not exactly `0.3`. It is a tiny bit off. Usually this does not matter, but it means you should **not compare two decimals with `==`**. You will see better ways to compare later.

## Good to know

- `cout` shows only about 6 digits unless you ask for more. That is what `setprecision` did above. The stored number has more digits than what was printed.
- Mixing an `int` and a `double` in a calculation gives a `double`. That is why `7 / 2.0` is `3.5`.

## Common mistakes

- **Using `int` when you need decimals.** The decimal part is lost.
- **Comparing decimals with `==`.** Tiny errors make them unequal.

## Check yourself

Which type would you pick to store the weight of a bag of rice, `2.5` kg? Which would you pick for the number of bags?
