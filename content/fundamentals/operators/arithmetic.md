---
title: Arithmetic operators
reviewed: 2026-12-20
reviewEveryMonths: 12
---

An operator is a symbol that tells the computer to do something with values. Arithmetic operators do maths: adding, subtracting, multiplying, dividing and finding a remainder.

## Think of a calculator

The buttons on a calculator are `+`, `-`, `×` and `÷`. Programming has the same operations, with slightly different symbols, because a keyboard has no `×` or `÷`.

## The five operators

| Operator | Meaning | Example | Result |
| -------- | ------- | ------- | ------ |
| `+` | Add | `10 + 3` | `13` |
| `-` | Subtract | `10 - 3` | `7` |
| `*` | Multiply | `10 * 3` | `30` |
| `/` | Divide | `10 / 3` | `3` |
| `%` | Remainder | `10 % 3` | `1` |

The values an operator works on are called **operands**. In `10 + 3`, the operands are `10` and `3`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 3;

    cout << a + b << endl;      // 13
    cout << a - b << endl;      // 7
    cout << a * b << endl;      // 30
    cout << a / b << endl;      // 3     (whole numbers divide to a whole number)
    cout << a % b << endl;      // 1     (what is left over)
    cout << a / 3.0 << endl;    // 3.33333  (one decimal makes the answer a decimal)
    cout << -a << endl;         // -10   (a minus sign in front flips the sign)
    return 0;
}
```

## Division needs care

- **Two whole numbers give a whole number.** `10 / 3` is `3`, and the decimal part is thrown away. If you want `3.33`, make at least one side a decimal, like `10 / 3.0`.
- **Never divide by zero.** With whole numbers the result is undefined: the program may crash or give a meaningless answer, depending on the computer. With decimals you get a strange special value (`inf`) instead of a number. Always check that the divisor is not zero first.

## Good to know

- `*` is the multiply sign. There is no `x`. Writing `2x` is an error.
- Brackets work like in maths. `(2 + 3) * 4` is `20`.
- The `%` operator has its own topic below, because it is very useful.

## Common mistakes

- **Expecting a decimal from `/` on two whole numbers.**
- **Forgetting the `*`.** Maths writes `2(3 + 4)`, but C++ needs `2 * (3 + 4)`.

## Check yourself

What do `17 / 5`, `17 % 5` and `17 / 5.0` give?
