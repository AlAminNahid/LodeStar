---
title: Pointer types
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A pointer always has a type that says what kind of value it points to. There is an `int*` for integers, a `double*` for decimals, a `char*` for characters, and a few special kinds worth knowing.

## Think of labelled keys

A set of keys might be labelled "front door", "car" and "shed". The labels tell you what each key opens. A pointer's type is its label: it tells the compiler what is at the address, so it knows how to read it.

## Why the type matters

An address on its own does not say how many bytes to read, or how to understand them. The pointer's type fills that in:

- `int*` reads 4 bytes as a whole number.
- `double*` reads 8 bytes as a decimal.
- `char*` reads 1 byte as a character.

The type also decides how far `p + 1` moves, as the last topic showed. So the type of the pointer must match the type of the thing it points to.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 5;
    double d = 2.5;
    char c = 'A';

    int* pi = &i;
    double* pd = &d;
    char* pc = &c;
    cout << *pi << " " << *pd << " " << *pc << endl;    // 5 2.5 A

    int** pp = &pi;                  // a pointer to a pointer
    cout << **pp << endl;            // 5

    const int* readOnly = &i;        // can read i through this, but not change it
    cout << *readOnly << endl;       // 5
    // *readOnly = 6;                // error: it is read-only

    int* const fixed = &i;           // always points at i, but can change i
    *fixed = 7;
    cout << i << endl;               // 7
    // fixed = &d;                   // error: fixed cannot point anywhere else
    return 0;
}
```

It prints `5 2.5 A`, `5`, `5` and `7`.

## The kinds, one by one

- **Typed pointers** (`int*`, `double*`, `char*`) are the normal case.
- **Pointer to pointer** (`int**`) holds the address of another pointer. You follow it twice with `**`. You will meet it with lists of lists.
- **`void*`** is a pointer with no type. It can hold the address of anything, but you cannot follow it until you convert it back to a real type. It is used in low-level code.
- **`nullptr`** is the "points to nothing" value, and it works for any pointer type.

## Pointers and const

The word `const` can protect the value, the pointer, or both. Read it from the right:

- `const int* p` means "p points to an **int that is const**". You can move `p`, but you cannot change the value through it.
- `int* const p` means "p is a **const pointer** to an int". You can change the value, but you cannot make `p` point somewhere else.

In the example, the two commented-out lines would both be errors if you removed the `//`.

## Types must match

C++ will not let you point a `double*` at an `int`:

```cpp
double* wrong = &i;     // error: types do not match
```

This is a good thing. It stops you from reading an `int`'s bytes as if they were a `double`.

## Good to know

- Every pointer is the same size, regardless of what it points to. On a 64-bit computer, that is 8 bytes. `sizeof(int*)` and `sizeof(double*)` are both 8.
- A `char*` is also how C-style text is held. You will meet that in the strings topics.

## Common mistakes

- **Pointing to the wrong type.**
- **Following a `void*` without converting it.**
- **Mixing up `const int*` and `int* const`.**

## Check yourself

What is the difference between `const int* a` and `int* const b`? Which one lets you write `*a = 4;`?
