---
title: Compound assignment
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Compound assignment operators are shortcuts that change a variable using its own value. For example, `score += 5` means "add 5 to score".

## Think of a piggy bank

When you add coins to a piggy bank, you do not empty it and rebuild the total. You just add to what is already there. Compound assignment does the same to a variable.

## The shortcuts

| Short form | Long form | Meaning |
| ---------- | --------- | ------- |
| `x += 3` | `x = x + 3` | add 3 |
| `x -= 3` | `x = x - 3` | subtract 3 |
| `x *= 3` | `x = x * 3` | multiply by 3 |
| `x /= 3` | `x = x / 3` | divide by 3 |
| `x %= 3` | `x = x % 3` | keep the remainder after dividing by 3 |

They do exactly the same thing as the long form. They are just shorter and easier to read.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 10;

    score += 5;                 // 10 + 5
    cout << score << endl;      // 15

    score -= 3;                 // 15 - 3
    cout << score << endl;      // 12

    score *= 2;                 // 12 * 2
    cout << score << endl;      // 24

    score /= 5;                 // 24 / 5 (whole number division)
    cout << score << endl;      // 4

    score %= 3;                 // remainder of 4 / 3
    cout << score << endl;      // 1
    return 0;
}
```

It prints `15`, `12`, `24`, `4` and `1`. Each line starts from the result of the one before.

## Where they are useful

- Keeping a running total: `total += price;` for each item.
- Counting down: `lives -= 1;`.
- Doubling or halving a value: `size *= 2;` or `size /= 2;`.

## Good to know

- The operator symbol comes **before** the `=`. Write `+=`, not `=+`.
- The rules of types still apply. `score /= 5` with a whole number divides as whole numbers, and drops the decimals.

## Common mistakes

- **Writing `=+` instead of `+=`.** `x =+ 5` means "store positive 5 in x", and not "add 5".
- **Forgetting that `x /= 2` on an `int` cuts off the decimals.**

## Check yourself

If `int n = 8;`, what is `n` after `n += 2; n *= 3;`?
