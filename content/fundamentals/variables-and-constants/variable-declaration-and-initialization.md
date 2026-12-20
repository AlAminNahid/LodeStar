---
title: Variable declaration and initialization
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Declaring a variable means telling the computer its name and its type. Initializing it means giving it its first value. They are two different steps, though we often do both on one line.

## Think of a new notebook

First you buy a notebook and write "Shopping" on the cover. That is the *declaration*: the notebook now exists and has a name. Then you write the first item on the first page. That is the *initialization*: it now holds something useful.

## Declaration

You write the type, then the name:

```cpp
int age;
```

This tells the computer: "set aside space for a whole number, and call it `age`." The variable exists now, but we have not chosen a value for it yet.

## Initialization

You can give it a value later, using `=`:

```cpp
age = 20;
```

Or you can declare and initialize on the same line. This is the usual way:

```cpp
int height = 170;
```

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int age;                 // declaration: name and type, no value yet
    age = 20;                // gives it its first value

    int height = 170;        // declaration and initialization together

    int a = 1, b = 2;        // several of the same type on one line

    cout << age << " " << height << " " << a << " " << b << endl;
    return 0;
}
```

It prints `20 170 1 2`.

## The important rule

In C++, a variable that you declare but never give a value does **not** start at zero. It holds whatever junk was already in that memory. If you read it, you get an unpredictable number, and your program can behave differently each time you run it.

So the best habit is to **give every variable a value when you declare it**. If you do not know the real value yet, start with a sensible one, like `0`.

## Other rules

- **Declare before you use.** The computer reads from top to bottom. A name must exist before a line that uses it.
- **Declare each name only once** in the same place. Declaring `int age;` twice is an error.
- **The type is fixed.** An `int` variable stays a whole number. You cannot change it into text later.

## Common mistakes

- **Using a variable that was never given a value.** This is one of the most common bugs for beginners.
- **Forgetting the semicolon** at the end of the line.

## Check yourself

What is wrong with this code, and how would you fix it?

```cpp
int total;
int result = total + 5;
```
