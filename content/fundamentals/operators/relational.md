---
title: Relational operators
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Relational operators compare two values. The answer is always a `bool`: either `true` or `false`.

## Think of asking a yes or no question

"Is Sam older than Priya?" The answer is yes or no. Relational operators let a program ask questions like that, so it can decide what to do next.

## The six operators

| Operator | Question it asks | Example (`age` is 20) | Result |
| -------- | ---------------- | --------------------- | ------ |
| `==` | Is it equal to? | `age == 20` | `true` |
| `!=` | Is it not equal to? | `age != 20` | `false` |
| `<` | Is it less than? | `age < 18` | `false` |
| `>` | Is it greater than? | `age > 18` | `true` |
| `<=` | Is it less than or equal? | `age <= 20` | `true` |
| `>=` | Is it greater than or equal? | `age >= 21` | `false` |

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 20;

    cout << boolalpha;                   // show true/false instead of 1/0
    cout << (age == 20) << endl;         // true
    cout << (age != 20) << endl;         // false
    cout << (age > 18) << endl;          // true
    cout << (age >= 21) << endl;         // false
    return 0;
}
```

The brackets around each comparison are needed here, because `cout` uses `<<` and the two would otherwise get mixed up.

## The most famous mistake

`=` and `==` look alike, but they are completely different:

- `=` **stores** a value. `age = 20` puts 20 into `age`.
- `==` **compares**. `age == 20` asks whether `age` is 20.

Using `=` where you meant `==` is a classic bug. It does not give an error. It silently changes your variable.

## You cannot chain comparisons

In maths you can write `1 < x < 10`. In C++ that does not work the way you expect. It checks `1 < x` first, which gives `true` or `false` (`1` or `0`), and then compares that with `10`. It is nearly always `true`:

```cpp
int x = 15;
cout << (1 < x < 10);    // prints 1, even though 15 is not below 10!
```

Because it is almost always a mistake, some compilers refuse to compile it, and others only show a warning. If yours lets it through, it prints `1`, which is wrong.

To check a range properly, you need to combine two comparisons with `&&`. That is the next topic.

## Good to know

- You can compare numbers and characters. `'a' < 'b'` is `true`, because letters have number codes.
- Be careful comparing decimals with `==`. Tiny rounding errors can make equal-looking numbers unequal.

## Common mistakes

- **Writing `=` instead of `==`.**
- **Chaining comparisons** like `1 < x < 10`.

## Check yourself

If `int x = 7;`, what are `x > 7`, `x >= 7` and `x != 7`?
