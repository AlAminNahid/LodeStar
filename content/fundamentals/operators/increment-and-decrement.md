---
title: Increment and decrement
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Increment `++` adds 1 to a variable. Decrement `--` subtracts 1. They are the shortest way to count up or down by one.

## Think of a tally counter

A clicker that people use to count a crowd goes up by one for every click. `++` is that click. `--` is the button that undoes one.

## The basic use

These three lines all do the same thing:

```cpp
count = count + 1;
count += 1;
count++;
```

Programmers use `count++` all the time, so you will see it everywhere. It is especially common in loops, which come later.

## Prefix and postfix

You can put the operator **after** the variable (`count++`, postfix) or **before** it (`++count`, prefix). On its own line, they do the same thing. The difference only shows when you use the result in the same line:

- **Postfix `a++`:** gives you the **old** value first, then adds 1.
- **Prefix `++a`:** adds 1 first, then gives you the **new** value.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = a++;        // b gets the old value (5), then a becomes 6
    cout << a << " " << b << endl;    // 6 5

    int c = 5;
    int d = ++c;        // c becomes 6 first, then d gets 6
    cout << c << " " << d << endl;    // 6 6

    int lives = 3;
    lives--;
    cout << lives << endl;            // 2
    return 0;
}
```

It prints `6 5`, then `6 6`, then `2`. Compare the first two lines: `b` is `5` but `d` is `6`. That is the whole difference.

## A good habit

If you only want to add one, write `count++;` on a line of its own, and nothing is confusing. Avoid squeezing `++` into a bigger expression, such as `x = y++ + ++y;`. It is hard to read, and in some cases the result is not even defined.

## Good to know

- They work only on variables. `5++` is an error, because you cannot change the number 5.
- `++` and `--` also work on decimals and characters. If `letter` is a `char` holding `'A'`, then `letter++` makes it `'B'`.

## Common mistakes

- **Mixing up prefix and postfix** when using the result.
- **Using `++` twice on the same variable in one line.**

## Check yourself

If `int x = 10;`, what are `x` and `y` after `int y = x--;`? What would they be after `int y = --x;`?
