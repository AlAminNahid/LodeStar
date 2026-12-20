---
title: Operator precedence and associativity
reviewed: 2026-12-20
reviewEveryMonths: 12
---

When a line has several operators, the computer needs to know which to do first. **Precedence** is the order of importance between different operators. **Associativity** is the direction it works when the operators are equally important.

## Think of the maths you learned at school

In maths, `2 + 3 × 4` is `14`, not `20`. You multiply first, then add. Programming follows the same idea, and it extends it to all the operators.

## Precedence: who goes first

From the most important to the least, for the operators you know so far:

1. **Brackets** `( )`
2. **Unary** operators: `!`, `++`, `--`, and a minus sign in front of a number
3. **Multiply, divide, remainder** `*` `/` `%`
4. **Add, subtract** `+` `-`
5. **Order comparisons** `<` `>` `<=` `>=`
6. **Equality** `==` `!=`
7. **AND** `&&`
8. **OR** `||`
9. **Ternary and assignment** `?:` `=` `+=` and the like

You do not have to memorise this. Just remember: brackets first, then maths, then comparisons, then `&&`, then `||`, and assignment last.

## Associativity: the direction

If two operators have the same precedence, the associativity decides the direction. Most operators go **left to right**:

- `10 - 4 - 3` is `(10 - 4) - 3`, which is `3`.
- `20 / 5 * 2` is `(20 / 5) * 2`, which is `8`.

A few go **right to left**, mainly assignment: `a = b = 5` stores 5 into `b` first, then into `a`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << 2 + 3 * 4 << endl;       // 14  (multiply first)
    cout << (2 + 3) * 4 << endl;     // 20  (brackets first)
    cout << 10 - 4 - 3 << endl;      // 3   (left to right)
    cout << 20 / 5 * 2 << endl;      // 8   (left to right)

    cout << boolalpha;
    cout << (5 > 3 && 2 > 4 || 1 < 2) << endl;     // true  (&& goes before ||)
    cout << ((5 > 3 && 2 > 4) || 1 < 2) << endl;   // true  (same, with brackets)
    return 0;
}
```

Both of the last two lines give the same answer. Your compiler may warn about the first one, and that warning is it telling you to add brackets, as in the second. The second line works like this: `5 > 3` is true, `2 > 4` is false, so `true && false` is false. Then `false || (1 < 2)` is `false || true`, which is `true`.

## The best advice

**When in doubt, use brackets.** `(a * b) + c` says exactly what you mean, even if the precedence would have done the same. Brackets cost nothing, and they make the code easier to read for you and for everyone else.

## Common mistakes

- **Assuming strict left-to-right order** like on a basic calculator.
- **Mixing `&&` and `||` without brackets.** It is easy to read them the wrong way.
- **Relying on a precedence table you only half remember.**

## Check yourself

What are `8 - 2 * 3` and `(8 - 2) * 3`? Which operators run first in each?
