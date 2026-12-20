---
title: Polymorphism
reviewed: 2026-12-20
reviewEveryMonths: 12
---

Polymorphism means "many forms". In programming, it means that **the same call can do different things depending on which object receives it**.

## Think of a remote control with one "play" button

Press play on a music player and you hear a song. Press the same button on a video player and a film starts. The button is the same, but each device does the right thing for itself. You do not need to know what kind of device it is.

## Two kinds

- **Compile-time polymorphism** is decided before the program runs. You have already met it: **function overloading**, where `square(int)` and `square(double)` share a name.
- **Run-time polymorphism** is decided **while the program runs**, using inheritance and `virtual` functions. This is the one people usually mean, and the rest of this note is about it.

## The idea

Suppose a `Shape` has a function `area()`, and `Circle` and `Rectangle` each work it out differently. If you hold a list of shapes, you want to say `shape->area()` and get the right answer for each one, without checking what kind it is.

For this to work, three things are needed:

1. The parent function is marked **`virtual`**.
2. The child writes its own version, and marks it **`override`**.
3. You call it through a **pointer (or reference) to the base class**.

## An example

```cpp
#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() = 0;               // pure virtual: no body here
    virtual ~Shape() {}                      // see the note below
};

class Circle : public Shape {
    double r;
public:
    Circle(double radius) : r(radius) {}
    double area() override {
        return 3.14159 * r * r;
    }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height) : w(width), h(height) {}
    double area() override {
        return w * h;
    }
};

int main() {
    Circle c(2);
    Rectangle r(3, 4);

    Shape* shapes[2] = { &c, &r };           // base pointers to different kinds
    for (int i = 0; i < 2; i++) {
        cout << shapes[i]->area() << endl;   // the right version runs
    }
    return 0;
}
```

It prints `12.5664` and then `12`. The loop is written once. Each pointer is a `Shape*`, but the call goes to the `Circle` version for the circle, and the `Rectangle` version for the rectangle. If you later add a `Triangle` class, this loop does not need to change.

## virtual, override and `= 0`

- **`virtual`** tells C++ to look at the real type of the object at run time. Without it, a call through a `Shape*` would always use `Shape`'s version.
- **`override`** asks the compiler to check that you really are replacing a parent's `virtual` function. It catches typos in the name or the parameters.
- **`= 0`** makes the function **pure virtual**: it has no body, and every child **must** provide one. A class with a pure virtual function is called an **abstract class**, and you cannot make an object of it. It is a plan for others to follow, and that is abstraction at work.

## A virtual destructor

When a class is meant to be a base, give it a **virtual destructor**, as above. Otherwise, deleting a child object through a base pointer would run only the base's cleanup, which can leak memory.

## Why it matters

Polymorphism lets you write code that works with a **general idea** (a shape, a payment, a notification) and does not care about the details. New kinds can be added later without changing the code that uses them.

## Common mistakes

- **Forgetting `virtual`.** The base version runs, and the child's is ignored.
- **Calling through an object copy, not a pointer or reference.** Polymorphism works only through pointers or references.
- **Forgetting `override`,** and silently creating a different function by mistake.

## Check yourself

What would happen in the example if you removed `virtual` from a non-pure version of `area()` in `Shape`? Which version would a `Shape*` call?
