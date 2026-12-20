---
title: OOP fundamentals
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Object oriented programming, or OOP, is a way of organizing a program around **objects**: things that bundle some data together with the actions that work on that data. It models the program on the real world, where things have properties and can do things.

## Think of a blueprint and houses

An architect draws one **blueprint**. From it, builders can make many **houses**. Every house follows the blueprint, but each one is a separate thing, with its own paint colour and its own furniture.

- The blueprint is a **class**.
- Each house is an **object** (also called an **instance**).

A class describes what something has and what it can do. An object is one real thing made from that description.

## What is inside a class

A class groups two kinds of members:

- **Data members** (also called attributes or fields) are the properties, such as `width` and `height`.
- **Member functions** (also called methods) are the actions, such as `area()`.

Keeping them together is the whole idea. The data and the code that works on it live in one place.

## Making and using an object

```cpp
class Rectangle {
public:
    double width;
    double height;

    double area() {
        return width * height;
    }
};
```

This only describes a rectangle. No rectangle exists yet. You create objects like you create variables, and you reach their members with a dot:

```cpp
Rectangle r;
r.width = 4;
r.height = 3;
r.area();        // 12
```

## An example

```cpp
#include <iostream>
using namespace std;

class Rectangle {
public:
    double width;
    double height;

    double area() {
        return width * height;
    }
};

int main() {
    Rectangle a;
    a.width = 4;
    a.height = 3;

    Rectangle b;
    b.width = 10;
    b.height = 2;

    cout << a.area() << endl;     // 12
    cout << b.area() << endl;     // 20
    return 0;
}
```

It prints `12`, then `20`. Both objects come from the same class, but each keeps its own `width` and `height`. When `a.area()` runs, it uses `a`'s numbers.

## public and private

The word `public:` means that the members after it can be used from anywhere. The opposite is `private:`, which means they can only be used by the class's own functions. Hiding data like this is a big idea, and the next topics come back to it.

In a `class`, members are **private by default**. A `struct` is almost the same thing, but its members are **public by default**.

## Why use OOP?

- **Organization.** Related data and actions stay together.
- **Reuse.** One class can create as many objects as you like.
- **Safer code.** You can hide the data, and let others use it only through your functions.
- **Fits big programs.** A large project becomes a set of cooperating objects.

## Common mistakes

- **Confusing the class with an object.** The class is the plan. You cannot use `Rectangle.width`. You use `r.width`, on an object.
- **Forgetting the semicolon** after the closing bracket of a class.
- **Forgetting `public:`,** so that members are private and the code outside cannot reach them.

## Check yourself

If you made a class `Student` with a name and a grade, which would be the class and which would be an object: "Student", or "Asha, grade 9"?
