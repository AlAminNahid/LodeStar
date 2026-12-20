---
title: Friend functions
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A friend function is an ordinary function, not a member of the class, that has been given special permission to use the class's **private** members.

## Think of giving a friend your house key

Normally only the people living in your house can go into your private rooms. But you can give a trusted friend a key. They are not a family member, yet they can come in. A friend function is that trusted friend, and the class decides who gets the key.

## How it works

Inside the class, you write the function's declaration with the word `friend` in front. That one line is the permission slip. The function itself is written outside the class, as normal, with no `friend` and no `Box::`:

```cpp
class Box {
private:
    double width;
public:
    Box(double w) : width(w) {}
    friend void printWidth(const Box& b);     // permission slip
};

void printWidth(const Box& b) {               // a normal function
    cout << "Width is " << b.width << endl;   // allowed to see the private width
}
```

Without the `friend` line, `printWidth` could not read `b.width`, because it is private.

## An example

```cpp
#include <iostream>
using namespace std;

class Box {
private:
    double width;
public:
    Box(double w) : width(w) {}

    friend void printWidth(const Box& b);
    friend ostream& operator<<(ostream& out, const Box& b);
};

void printWidth(const Box& b) {
    cout << "Width is " << b.width << endl;
}

ostream& operator<<(ostream& out, const Box& b) {
    out << "Box(" << b.width << ")";
    return out;
}

int main() {
    Box b(5);
    printWidth(b);          // Width is 5
    cout << b << endl;      // Box(5)
    return 0;
}
```

It prints `Width is 5`, then `Box(5)`.

The second friend is the classic use. It teaches `cout` how to print a `Box`, so that `cout << b` works. That function cannot be a member of `Box`, because the object on the left of `<<` is `cout`, so it is made a friend instead.

## When to use it

- **Printing and reading objects** with `<<` and `>>`.
- **Operators that need to work on two different types** of objects.
- **Two classes that must work very closely** and need access to each other's insides.

## Rules to remember

- **It is not a member.** It has no `this`, and you call it like a normal function, not with a dot.
- **The class decides.** A function cannot make itself a friend. The class has to grant it.
- **It is not inherited,** and it is not mutual. If `Box` makes a function its friend, that tells you nothing about the other direction.
- **Where you write the `friend` line does not matter,** whether it is in `public` or `private`.

## Use it sparingly

A friend breaks encapsulation, because it can look inside the class and change private data. A few friends for things like `<<` are fine. Many friends are a warning sign, because the class is no longer protecting its data. Ask first whether a public getter would do the job.

## Common mistakes

- **Trying to use private members without the `friend` line.** The compiler says they are private.
- **Writing `friend` in the function's definition** instead of the class.
- **Writing `Box::` in front of the function name.** It is not a member.
- **Making too many friends.**

## Check yourself

Why does the `printWidth` function need to be a friend of `Box`? What would the compiler say without it?
