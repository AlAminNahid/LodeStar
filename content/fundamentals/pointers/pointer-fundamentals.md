---
title: Pointer fundamentals
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A pointer is a variable that stores a **memory address**, the location of another variable, instead of storing a normal value. It does not hold the data itself. It holds directions to where the data lives.

## Think of a house address

A house has people inside it. A piece of paper with the house's address on it is not the house, but it tells you exactly where to go. A pointer is that piece of paper. The variable is the house, and the pointer holds its address.

## Memory has addresses

Every variable lives somewhere in the computer's memory, and every spot in memory has an address, like a house number. You can ask for it with the **address-of** operator, `&`:

```cpp
int age = 20;
&age        // the address where age lives
```

Printing an address shows a long hexadecimal number, such as `0x16fdff0ac`. The exact number is different each time you run the program, so you never rely on it. What matters is the idea.

## Making and using a pointer

Two symbols do the work, and both use `*`:

- In a **declaration**, `*` means "this is a pointer": `int* p;` is a pointer to an `int`.
- In an **expression**, `*` means "go to that address and use what is there". This is called **dereferencing**.

```cpp
int* p = &age;     // p now holds the address of age
*p                 // go to that address: this is age itself
```

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 20;
    int* p = &age;                 // p points to age

    cout << age << endl;           // 20
    cout << *p << endl;            // 20   (follow the pointer, read the value)

    *p = 21;                       // follow the pointer, change the value
    cout << age << endl;           // 21   (age itself changed!)
    return 0;
}
```

It prints `20`, `20` and `21`. Changing `*p` changed `age`, because `p` points right at it.

## Why would we want this?

- **Changing a variable from another place,** such as inside a function.
- **Working with lists and big data** without copying it.
- **Creating memory while the program runs,** which the memory management topic explains.

## nullptr: pointing at nothing

A pointer that does not point to anything yet should be set to `nullptr`:

```cpp
int* p = nullptr;
```

Before you use a pointer, you can check that it is not null: `if (p != nullptr)`. Following a null pointer usually crashes the program.

## Good to know

- A pointer's type says what it points to. `int*` points to an `int`.
- A pointer is itself a variable, with its own address and its own size, typically 8 bytes on a 64-bit computer.
- Always give a pointer a value. A pointer you never set holds a random address, and using it is dangerous.

## Common mistakes

- **Mixing up the two meanings of `*`.** In `int* p`, it makes a pointer. In `*p`, it follows one.
- **Declaring several pointers on one line.** In `int* a, b;`, only `a` is a pointer. `b` is a plain `int`. Write `int *a, *b;` or use two lines.
- **Using a pointer that was never set,** or that is `nullptr`.

## Check yourself

If `int x = 5; int* p = &x; *p = *p + 3;`, what is `x` afterwards?
