---
title: Variable naming conventions
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A naming convention is an agreed way of choosing names, so that code is easy to read. There are two parts: **rules** that C++ forces on you, and **conventions** that programmers follow to be clear.

## Think of labelling jars

Look at a kitchen shelf. A jar labelled `sugar` is clear. A jar labelled `x` makes you open it to find out. Good names save the reader, and that reader is often you, a month from now.

## The rules (the computer enforces these)

- Use only letters, digits and the underscore `_`.
- A name cannot start with a digit. `2nd` is not allowed, but `second` is.
- A name cannot contain spaces. Use `my_age` or `myAge`, not `my age`.
- A name cannot be a **keyword**, a word C++ already uses, such as `int`, `return` or `if`.
- Names are **case sensitive**. `age`, `Age` and `AGE` are three different variables.

## The conventions (good habits)

- **Say what it holds.** `studentAge` is better than `x` or `a1`.
- **Pick one style and keep it.** The two common styles are:
  - `camelCase`: the first word is lower case, the next words start with a capital, like `totalPrice`.
  - `snake_case`: words are lower case and joined with underscores, like `total_price`.
- **Keep it a sensible length.** Long enough to be clear, short enough to type. `count` is fine. `theNumberOfStudentsInTheClass` is too much.
- **Avoid confusing names.** Do not use `l` (a small L) or `O`, because they look like `1` and `0`.

Short names like `i` are acceptable in a tiny loop, which you will meet later. Anywhere else, use a real name.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int studentAge = 18;       // camelCase: clear and readable
    int total_price = 250;     // snake_case: also fine, just don't mix both

    // int 2nd = 5;            // not allowed: starts with a digit
    // int my age = 5;         // not allowed: contains a space
    // int return = 5;         // not allowed: return is a keyword

    cout << studentAge << " " << total_price << endl;   // 18 250
    return 0;
}
```

## Common mistakes

- **Names that say nothing.** `a`, `temp2` and `data` make the code hard to follow.
- **Mixing styles** in one program, such as `totalPrice` next to `final_score`.
- **Mixing up capital letters.** `Total` and `total` are different, so the program may not compile.

## Check yourself

Which of these are valid names, and which of the valid ones is the clearest for the price of a ticket?
`ticket price`, `ticketPrice`, `1price`, `price_of_ticket`, `class`
