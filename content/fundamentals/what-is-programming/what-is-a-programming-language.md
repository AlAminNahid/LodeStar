---
title: What is a programming language?
reviewed: 2026-12-25
reviewEveryMonths: 12
---

A programming language is a set of words and rules for writing instructions that a computer can carry out. C++, Python, Java and JavaScript are examples.

## Why not plain English?

Plain English can mean more than one thing. "Look at the dog with one eye" could describe you or the dog. A computer needs one exact meaning, so programming languages have strict rules.

## What the computer really understands

A computer's processor only understands **machine code**, which is long strings of 0s and 1s. Writing that by hand is slow and painful.

So we write in a language people can read, and a tool translates it for the machine.

- **High-level languages** (C++, Python, Java) read closer to human language.
- **Low-level languages** (assembly, machine code) are closer to what the processor does.

## The same task, two languages

Printing a greeting in Python:

```python
print("Hello")
```

And in C++:

```cpp
#include <iostream>

int main() {
    std::cout << "Hello";
    return 0;
}
```

C++ asks for more detail. In return it gives you more control and usually runs fast, which is one reason these notes use it.

## Syntax

The writing rules of a language are called its **syntax**. A missing `;` in C++ is like a broken sentence: the translator stops and tells you something is wrong.

## Common mistakes

- **Searching for the one best language.** Each suits different jobs. The ideas you learn in one carry over to the others.
- **Learning several at once.** Get comfortable with one first.

## Check yourself

In your own words, why can't you give a computer instructions in everyday English and expect it to run them directly?
