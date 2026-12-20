---
title: String
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A string is text: a sequence of characters, like a name, a word or a whole sentence. In C++ the type is called `string`.

## Think of beads on a thread

A single `char` is one bead. A string is many beads threaded together in order. You can look at one bead, count them, or join two threads into a longer one.

## Using a string

You need one extra line at the top to use it, and the text goes in **double quotes**:

```cpp
#include <string>
string name = "Ada";
```

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Ada";
    string last = "Lovelace";

    string full = first + " " + last;     // + joins strings together
    cout << full << endl;                 // Ada Lovelace
    cout << full.length() << endl;        // 12  (counts the space too)
    cout << full[0] << endl;              // A   (the first character)
    return 0;
}
```

It prints `Ada Lovelace`, then `12`, then `A`.

## What you can do with it

- **Join strings** using `+`. This is called concatenation.
- **Find the length** using `.length()`. It counts every character, including spaces.
- **Look at one character** using `[ ]`. Counting starts at `0`, so `full[0]` is the first one, not `full[1]`.

## How it differs from the other types

`int`, `double`, `char` and `bool` are the basic building blocks built into the language. `string` is a little different: it is provided by the C++ standard library, and it is made out of many `char` values. You can use it just like the others, but it comes with extra tools, like `.length()`.

## Single or double quotes?

- `'A'` with single quotes is one `char`.
- `"A"` with double quotes is a `string`, even when it has just one letter.
- `"Hello"` must use double quotes.

## Common mistakes

- **Forgetting that counting starts at 0.** The first character is at position `0`.
- **Trying to join text and a number with `+`.** `"Age: " + 5` does not give `Age: 5`. It compiles, but the result is wrong. Print them separately with `cout` instead.
- **Using single quotes for text.** `'Hello'` is an error.

## Check yourself

If `string word = "code";`, what are `word.length()` and `word[3]`?
