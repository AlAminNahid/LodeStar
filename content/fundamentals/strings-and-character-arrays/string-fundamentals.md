---
title: String fundamentals
reviewed: 2026-12-20
reviewEveryMonths: 12
---

The `string` type is C++'s friendly way to handle text. It grows and shrinks by itself, remembers its own length, and works with the normal operators, so you rarely have to worry about the details you saw with character arrays.

## Think of a stretchy ribbon

A character array is a ribbon of fixed length. A `string` is a stretchy ribbon: you can lengthen it, shorten it, and cut it, and it handles the room for you.

## The basics

To use it, add `#include <string>`. After that, it behaves like any other variable:

- **Make one:** `string s = "Hello";`
- **Join:** `s + " there"` makes a new string. `s += "!"` adds to the end of `s`.
- **Compare:** `==`, `!=`, `<` and `>` all work, and compare the text. `<` follows alphabetical order.
- **Length:** `s.length()` or `s.size()`. They are the same.
- **Empty check:** `s.empty()` is `true` when the string has no characters.
- **One character:** `s[0]` is the first. `s.at(0)` also gives the first, but it **checks the index** and stops the program with an error if it is out of range. `s[10]` on a short string does not check, and is undefined.

## An example

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Hello";
    s += ", world";                          // add to the end
    cout << s << endl;                       // Hello, world
    cout << s.length() << " " << s.size() << endl;   // 12 12

    cout << s[0] << s.at(4) << endl;         // Ho  (first and fifth letters)

    cout << boolalpha;
    cout << (s == "Hello, world") << endl;   // true

    string a = "apple", b = "banana";
    cout << (a < b) << endl;                 // true (apple comes before banana)

    string empty;
    cout << empty.empty() << endl;           // true
    return 0;
}
```

## Reading strings

There are two ways to read text, and they behave differently:

- **`cin >> s`** reads **one word**. It stops at the first space.
- **`getline(cin, s)`** reads the **whole line**, spaces included.

If the user types `Ada Lovelace`, then `cin >> s` gives `Ada`, and `getline(cin, s)` gives `Ada Lovelace`.

## A famous trap

If you read a number with `cin >> age`, the new line the user pressed afterwards stays waiting. A following `getline` reads that leftover new line, and returns an **empty** string at once. The fix is to throw the leftover away first:

```cpp
cin >> age;
cin.ignore();              // discard the leftover new line
getline(cin, name);        // now it reads the real line
```

## Strings versus character arrays

| | `string` | `char` array |
| --- | -------- | ------------ |
| Size | grows by itself | fixed |
| Compare | `==` works | needs `strcmp` |
| Copy | `=` works | needs `strcpy` |
| Safety | much safer | easy to overflow |

When you need the older style, `s.c_str()` gives a C-style text that you can pass to old functions.

## Good to know

- Strings are made of `char` values, so everything you know about characters still applies to each letter.
- `+` joins two strings, but at least one side must be a `string`. `"a" + "b"` is an error, but `string("a") + "b"` works.

## Common mistakes

- **Using `cin >> s` for a full name.** You only get the first word.
- **Forgetting `cin.ignore()`** after reading a number and before `getline`.
- **Using `s[i]` with a bad index.** Use `at()` while you are learning, so mistakes show up as errors.
- **Joining two plain texts with `+`.**

## Check yourself

If `string s = "code";`, what are `s.length()` and `s[1]`? What would `s.at(10)` do?
