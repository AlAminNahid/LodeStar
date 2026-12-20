---
title: Character (char)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A `char` holds a single character: one letter, one digit or one symbol, like `'A'`, `'7'` or `'!'`.

## Think of one tile in a word game

Each tile has exactly one letter on it. A `char` is like one tile. A whole word needs many tiles, and that is what the `string` type is for.

## Writing a character

A character goes in **single quotes**:

```cpp
char grade = 'A';
```

Double quotes mean something different. `"A"` is text (a string), while `'A'` is a single character. Mixing them up is a very common beginner error.

## The hidden secret: letters are numbers

Computers only understand numbers, so every character has a number code. The letter `'A'` is `65`, `'B'` is `66`, `'a'` is `97`, and `'0'` is `48`. This table of codes is called **ASCII**. A `char` is really a very small whole number that the computer shows as a letter.

You can see it when you do arithmetic on a `char`:

```cpp
#include <iostream>
using namespace std;

int main() {
    char grade = 'A';
    cout << grade << endl;       // A
    cout << grade + 1 << endl;   // 66  (the code for 'A' is 65, plus 1)

    char next = grade + 1;       // store that number back into a char
    cout << next << endl;        // B
    return 0;
}
```

It prints `A`, then `66`, then `B`. Adding `1` to `'A'` moves to the next letter in the code table.

## Special characters

Some characters cannot be typed directly, so we write them with a backslash:

- `'\n'` is a new line.
- `'\t'` is a tab.
- `'\''` is a single quote.

## Good to know

- The digit character `'7'` is **not** the number `7`. It is a character with the code `55`.
- A `char` stores exactly one character. Writing `'AB'` is a mistake: the compiler warns you, and the value is not what you expect.

## Common mistakes

- **Using double quotes for one character.** `char c = "A";` is an error.
- **Treating `'5'` as the number 5** when doing maths.

## Check yourself

What does `char c = 'C'; cout << c + 2;` print, a letter or a number? What would you need to change to print a letter?
