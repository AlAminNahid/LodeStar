---
title: Assignment operator
reviewed: 2026-12-20
reviewEveryMonths: 12
---

The assignment operator `=` puts a value into a variable. It is the most used operator in programming.

## Think of filling a box

You have a box with a label. `=` is the action of putting something inside it. Whatever was in the box before is thrown out.

## How it reads

```cpp
score = 25;
```

Do not read it as "score equals 25". Read it as "**store 25 into score**". The value always goes **from right to left**: the right side is worked out first, then the result is stored in the variable on the left.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5;                  // store 5 into a
    int b = a + 3;              // work out a + 3 (8), then store it in b
    a = a + 1;                  // work out a + 1 (6), then store it back in a
    cout << a << " " << b << endl;   // 6 8

    int x, y;
    x = y = 4;                  // chaining: 4 goes into y, then y goes into x
    cout << x << " " << y << endl;   // 4 4

    // Swapping two values needs a third box
    int first = 1, second = 2;
    int temp = first;           // keep a copy of first
    first = second;             // first becomes 2
    second = temp;              // second becomes 1
    cout << first << " " << second << endl;   // 2 1
    return 0;
}
```

It prints `6 8`, `4 4` and `2 1`.

## The line that confuses everyone

`a = a + 1;` looks impossible in maths, because a number can never equal itself plus one. But in programming it is not an equation. It means: take the current value of `a`, add 1, and store the result back into `a`. It is how you increase a variable.

## Rules

- **The left side must be a variable.** `5 = a;` is an error. You cannot put something into the number 5.
- **The right side can be any value.** A number, another variable, or a whole calculation.
- **It copies the value.** After `b = a`, the two variables are separate. Changing `a` later does not change `b`.

## Good to know

- `=` is for storing. `==` is for comparing. They are not the same.
- The assignment itself produces a value, which is why chaining like `x = y = 4` works.

## Common mistakes

- **Mixing up `=` and `==`.**
- **Trying to swap two variables** with `a = b; b = a;`. After the first line, the old `a` is gone. Use a third variable.

## Check yourself

After `int a = 2; int b = 5; a = b; b = a + 1;`, what are `a` and `b`?
