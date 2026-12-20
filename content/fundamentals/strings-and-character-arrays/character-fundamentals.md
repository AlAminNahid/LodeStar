---
title: Character fundamentals
reviewed: 2026-12-20
reviewEveryMonths: 12
---

You already know that a `char` holds a single character. This topic goes a little deeper: how characters are really numbers, the handy functions for checking and changing them, and a few tricks that every programmer uses.

## Think of a keyboard

Each key you press produces one character. Inside the computer, each of those characters is stored as a small number. The agreed table of numbers is called **ASCII**. For example, `'A'` is 65, `'a'` is 97 and `'0'` is 48. You can do arithmetic with them, because they really are numbers.

## Useful patterns

Because characters are numbers in a sensible order, a few tricks work:

- **Letters follow each other.** `'a' + 3` is `'d'`, because `d` is three letters after `a`.
- **Lower case is 32 more than upper case.** `'a' - 'A'` is `32`.
- **Digits follow each other too.** So `'7' - '0'` gives the real number `7`. This is how you turn a digit character into a number.

## Checking and changing characters

The `<cctype>` library has ready-made helpers:

| Function | Question or job |
| -------- | --------------- |
| `isdigit(c)` | is it a digit, `0` to `9`? |
| `isalpha(c)` | is it a letter? |
| `isupper(c)` / `islower(c)` | is it upper case / lower case? |
| `isspace(c)` | is it a space, tab or new line? |
| `toupper(c)` / `tolower(c)` | give the upper or lower case version |

The `is...` functions return a number: zero means no, and anything else means yes. So compare with `!= 0` to get a clean true or false.

## An example

```cpp
#include <iostream>
#include <cctype>
using namespace std;

int main() {
    char c = '7';
    cout << (c - '0') + 1 << endl;                       // 8  (digit char turned into a number)

    char letter = 'g';
    cout << static_cast<char>(toupper(letter)) << endl;  // G

    cout << boolalpha;
    cout << (isdigit(c) != 0) << " " << (isalpha(c) != 0) << endl;   // true false

    cout << 'a' - 'A' << endl;                           // 32

    char next = 'a' + 3;
    cout << next << endl;                                // d
    return 0;
}
```

It prints `8`, `G`, `true false`, `32` and `d`.

Notice the `static_cast<char>` around `toupper`. The function returns a number (an `int`), so without the cast, `cout` would print the code `71` and not the letter.

## Reading characters

When you read with `cin >> c`, it **skips spaces and new lines**, and takes the next visible character. If you need to read spaces as well, use `cin.get(c)`, which reads exactly the next character, whatever it is.

## Special characters

A few characters cannot be typed on a line, so we use a backslash:

- `'\n'` is a new line.
- `'\t'` is a tab.
- `'\\'` is a backslash.
- `'\''` is a single quote.
- `'\0'` is the **null character**, with the code `0`. It has an important job in the next topic.

## Common mistakes

- **Treating `'5'` as the number 5.** The character `'5'` is code 53. Subtract `'0'` to get the number.
- **Forgetting that `toupper` returns a number,** so you print `71` and not `G`.
- **Writing `"a"` for a character.** Double quotes make text, and single quotes make one character.

## Check yourself

What are `'z' - 'a'` and `'5' - '0'`? How would you turn the lower case letter in `char c = 'q';` into upper case?
