---
title: Size of data types (sizeof)
reviewed: 2026-12-20
reviewEveryMonths: 12
---

`sizeof` is a tool that tells you how much memory a type or a variable uses, counted in bytes.

## Think of luggage space

Before you travel, you check how much space a suitcase has. Each type of data takes up a certain amount of space in memory, and `sizeof` is how you ask "how big is this one?"

## Bytes in one minute

Memory is measured in **bytes**. One byte is 8 **bits**, and a bit is a single 0 or 1. The more bits a type has, the more different values it can hold. For example, 8 bits can make 256 different values, and 32 bits (4 bytes) can make about 4.3 billion. That is why an `int`, which uses 4 bytes, can hold numbers up to about 2 billion in either direction.

So the size of a type decides its range. A bigger type holds bigger numbers, but takes more memory.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "char: "      << sizeof(char)      << endl;
    cout << "bool: "      << sizeof(bool)      << endl;
    cout << "short: "     << sizeof(short)     << endl;
    cout << "int: "       << sizeof(int)       << endl;
    cout << "long long: " << sizeof(long long) << endl;
    cout << "float: "     << sizeof(float)     << endl;
    cout << "double: "    << sizeof(double)    << endl;

    int age = 20;
    cout << "age: " << sizeof(age) << endl;      // works on a variable too
    return 0;
}
```

On most computers it prints:

```
char: 1
bool: 1
short: 2
int: 4
long long: 8
float: 4
double: 8
age: 4
```

## How to use it

- **On a type:** `sizeof(int)`, with the type in brackets.
- **On a variable:** `sizeof(age)` gives the size of the variable's type.

## Why bother

- **To check, not guess.** Sizes can differ between computers. Instead of trusting a table, you can ask your own machine.
- **To understand limits.** If `sizeof(int)` is 4, you know roughly how big a number it can hold.
- **To save memory** when you handle huge amounts of data.

## Good to know

- `char` is always 1 byte by definition. The other sizes above are the usual ones, and are not promised by the language. For example, plain `long` is 4 bytes on some systems and 8 on others.
- A `string` does not have a fixed size, because it grows with its text. `sizeof` on a string does not tell you how long the text is. Use `.length()` for that.

## Common mistakes

- **Thinking the sizes are the same everywhere.** Always check if it matters.
- **Using `sizeof` to find the length of a string.** It gives the size of the string object, not the number of characters.

## Check yourself

If `sizeof(double)` is 8 and `sizeof(int)` is 4, how many bytes would you need to store 1,000 `double` values?
