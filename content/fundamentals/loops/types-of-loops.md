---
title: Types of loops
reviewed: 2026-12-20
reviewEveryMonths: 12
---

C++ has three main loops: `for`, `while` and `do-while`. They all repeat code, but each one suits a slightly different situation.

## Think of three ways to do a task

- "Do this **10 times**." You know the count in advance. That is a `for` loop.
- "Keep going **until** the cup is full." You do not know how many pours it will take. That is a `while` loop.
- "Taste the soup **at least once**, then keep adding salt while it is bland." You always do it first, and then you check. That is a `do-while` loop.

## The for loop

Use `for` when you know how many times to repeat. It puts the three ingredients (start, condition, step) in one line, so they are easy to see:

```cpp
for (int i = 1; i <= 5; i++) {
    cout << i << " ";
}
```

Read the brackets as `(start; condition; step)`. This prints `1 2 3 4 5`.

## The while loop

Use `while` when you do not know the count, and you simply continue as long as a condition holds. The condition is checked **before** each round:

```cpp
int money = 10;
while (money < 100) {
    money *= 2;
}
```

Starting from 10, the money becomes 20, 40, 80 and then 160. At 160, the condition `160 < 100` is false, so the loop stops. We could not have known in advance that it would take four rounds.

## The do-while loop

`do-while` is like `while`, but the condition is checked **after** the body. So the body always runs **at least once**:

```cpp
int n = 10;
do {
    cout << "I run once" << endl;
} while (n < 5);
```

The condition `10 < 5` is false from the start, but the message still prints one time, because the check only comes after. Note the semicolon after the closing bracket of a `do-while`.

## All three in one program

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {      // for: a known count
        cout << i << " ";
    }
    cout << endl;                       // 1 2 3 4 5

    int money = 10;
    while (money < 100) {               // while: an unknown count
        money *= 2;
    }
    cout << money << endl;              // 160

    int n = 10;
    do {                                // do-while: at least once
        cout << "I run once" << endl;
    } while (n < 5);
    return 0;
}
```

## Which one to pick

| Loop | Checks the condition | Best when |
| ---- | -------------------- | --------- |
| `for` | before each round | you know how many times |
| `while` | before each round | you repeat until something changes |
| `do-while` | after each round | the body must run at least once |

Any loop can be written with any of the three. The aim is to choose the one that reads most clearly. When you are unsure, `for` is a good default for counting, and `while` is a good default for "until".

## Good to know

- A variable made inside the `for` brackets, like `i`, exists only inside that loop.
- A semicolon right after `for (...)` or `while (...)` ends the loop with an empty body. That is almost always a bug.

## Common mistakes

- **Forgetting the semicolon** after the `while` of a `do-while`.
- **Using `do-while` when the body should sometimes be skipped.**
- **Forgetting to update the variable** in a `while`, which causes an infinite loop.

## Check yourself

You want to ask a user for a password and keep asking until it is correct, and you must ask at least once. Which loop fits best, and why?
