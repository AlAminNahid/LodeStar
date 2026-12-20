---
title: Character arrays
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A character array is an array of `char` that holds text. This is the original, C-style way of storing a word or a sentence. It is more basic than the `string` type, but it is still everywhere, and it shows what text really is inside the computer.

## Think of letters on a row of tiles

Picture a row of tiles, each with one letter, spelling "Hello". After the last letter, there is one special blank tile that means "the word ends here". That final marker is how the computer knows where the text stops.

## The null terminator

A character array that holds text must end with the special character `'\0'`, called the **null terminator**. It has the code `0`. Functions like `cout` read characters one by one until they hit it.

So the word `"Hello"` is stored as six characters:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
| ----- | - | - | - | - | - | - |
| char | `H` | `e` | `l` | `l` | `o` | `\0` |

This means the array needs **one extra space** for the terminator. Five letters need an array of size 6.

## Creating them

```cpp
char name[] = "Hello";                          // size is worked out for you: 6
char word[6] = {'H', 'e', 'l', 'l', 'o', '\0'}; // the same, written out
```

When you write the text in double quotes, C++ adds the `'\0'` for you.

## An example

```cpp
#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char name[] = "Hello";

    cout << name << endl;                          // Hello
    cout << sizeof(name) << " " << strlen(name) << endl;   // 6 5

    name[0] = 'J';                                 // change one character
    cout << name << endl;                          // Jello

    char copy[10];
    strcpy(copy, name);                            // copy the text across
    cout << copy << endl;                          // Jello

    char a[] = "cat";
    char b[] = "cat";
    cout << strcmp(a, b) << endl;                  // 0  (0 means they are equal)
    return 0;
}
```

It prints `Hello`, `6 5`, `Jello`, `Jello` and `0`.

- `sizeof(name)` is **6**, the size of the array, including the terminator.
- `strlen(name)` is **5**, the number of characters before the terminator.

## The tools in `<cstring>`

| Function | What it does |
| -------- | ------------ |
| `strlen(s)` | number of characters before the `'\0'` |
| `strcpy(dest, src)` | copies `src` into `dest` |
| `strcat(dest, src)` | adds `src` to the end of `dest` |
| `strcmp(a, b)` | compares two texts, and gives `0` when they are equal |

## What you cannot do

Arrays are not like normal variables, so some things that look natural do not work:

- **You cannot compare with `==`.** `a == b` compares where the two arrays live in memory, not their letters, so it is not what you want. Use `strcmp`.
- **You cannot assign one array to another** with `=`. Use `strcpy`.

## Reading text

- `cin >> name` reads **one word** and stops at a space. It also does not check the size, so a long word can overflow the array. Avoid it.
- `cin.getline(name, 20)` reads a whole line, and stops at 19 characters, leaving room for the terminator. This is the safe way.

## Danger: running past the end

The array has a fixed size, and C++ will not stop you from writing past it. If the text is longer than the array, `strcpy` and `strcat` write over memory that is not yours. This is called a **buffer overflow**, and it is a famous source of bugs and security holes.

- Always make the array big enough, including the `'\0'`.
- If the terminator is missing, functions keep reading past the end, into unrelated memory.

## Why learn this when `string` exists?

The `string` type is safer and easier, and it is what you should use in most new code. But character arrays are still used in older code, in many libraries, and in the way programs are started. And they explain how text works under the hood.

## Common mistakes

- **Forgetting the extra space** for `'\0'`.
- **Comparing with `==`** instead of `strcmp`.
- **Copying text into an array that is too small.**
- **Using `cin >> name`** for input that may be long.

## Check yourself

How big must a `char` array be to hold the word `"world"`? What would `strlen` give for it?
