---
title: Logical operators
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Logical operators combine true or false answers into one bigger answer. They let you ask questions with more than one condition.

## Think of rules for entering a cinema

"You can enter if you have a ticket **and** you are old enough." "You get a discount if you are a student **or** a senior." "You may not enter if you are **not** wearing a shirt." Those words, *and*, *or* and *not*, are exactly what logical operators are.

## The three operators

| Operator | Name | Meaning |
| -------- | ---- | ------- |
| `&&` | AND | `true` only when **both** sides are true |
| `\|\|` | OR | `true` when **at least one** side is true |
| `!` | NOT | flips `true` to `false`, and `false` to `true` |

## Truth tables

A truth table shows every possible result:

| `a` | `b` | `a && b` | `a \|\| b` |
| --- | --- | -------- | ---------- |
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

And for NOT: `!true` is `false`, and `!false` is `true`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 20;
    bool hasTicket = true;

    cout << boolalpha;
    cout << (age >= 18 && hasTicket) << endl;     // true  (both are true)
    cout << (age < 18 || hasTicket) << endl;      // true  (the second is true)
    cout << !hasTicket << endl;                   // false (flipped)

    int x = 15;
    cout << (x > 1 && x < 10) << endl;            // false (15 is not below 10)
    return 0;
}
```

The last line is the correct way to check a range, which we could not do with `1 < x < 10`.

## Short-circuiting

C++ reads the conditions from left to right and **stops as soon as the answer is known**:

- For `&&`, if the left side is `false`, the whole thing is `false`, so the right side is skipped.
- For `||`, if the left side is `true`, the whole thing is `true`, so the right side is skipped.

This is useful for safety:

```cpp
int x = 0;
bool ok = (x != 0 && 10 / x > 2);    // the division is never run when x is 0
```

If `x` is `0`, the left side is `false`, so `10 / x` is skipped, and the program does not crash.

## Good to know

- `&&` and `||` are two symbols each. A single `&` or `|` is a different operator.
- Use brackets when you mix `&&` and `||`, so the meaning is obvious.

## Common mistakes

- **Using `&` instead of `&&`**, or `|` instead of `||`.
- **Writing `x > 1 && < 10`.** Each side needs its own full comparison: `x > 1 && x < 10`.

## Check yourself

If `a` is `true` and `b` is `false`, what are `a && b`, `a || b` and `!a || b`?
