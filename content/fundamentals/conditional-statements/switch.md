---
title: switch
reviewed: 2026-12-26
reviewEveryMonths: 12
---

A **`switch`** picks a branch by matching one value against a list of fixed cases. It is a clear alternative to a long `if / else if` chain that compares the same variable again and again.

## Think of a lift

You press one button and the lift goes to that floor. There is no "greater than", only "which button?"

## The shape

```cpp
#include <iostream>
using namespace std;

int main() {
    int day = 3;
    switch (day) {
        case 1:
            cout << "Monday" << endl;
            break;
        case 2:
            cout << "Tuesday" << endl;
            break;
        case 3:
            cout << "Wednesday" << endl;
            break;
        default:
            cout << "Another day" << endl;
    }
    return 0;
}
```

```text
Wednesday
```

- `case` marks a value to match.
- `break` leaves the switch.
- `default` handles everything else. Include it, even if only to report the unexpected.

## Fall-through

A `case` is an **entry point**, not a box. Without `break`, execution runs into the next case:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 1;
    switch (n) {
        case 1: cout << "one ";
        case 2: cout << "two ";
        case 3: cout << "three";
    }
    cout << endl;
    return 0;
}
```

```text
one two three
```

Usually that is a bug. Sometimes it is useful for **grouping**:

```cpp
switch (grade) {
    case 'A':
    case 'B':
        cout << "Great" << endl;
        break;
    default:
        cout << "Keep going" << endl;
}
```

When a fall-through is intentional, write `[[fallthrough]];` (C++17) so readers and the compiler know.

## What it can match

Integers, characters and `enum` values, against **constants** known at compile time. It cannot match ranges, decimals or `std::string`.

## Going deeper: enums

`switch` shines with an enumeration, because the compiler can warn you when you forget a value:

```cpp
enum class Light { Red, Yellow, Green };
```

This only works if you leave out `default`, so choose deliberately.

## switch or if?

| Use `switch` | Use `if` |
| --- | --- |
| One value against fixed options | Ranges such as `>= 40` |
| Menus, commands, states | Several variables together |

## Common mistakes

- **Forgetting `break`.**
- **Expecting ranges** to work.
- **Declaring a variable inside a case** without braces, which does not compile.

## Check yourself

1. Write a switch for a four-option calculator using `'+'`, `'-'`, `'*'`, `'/'`.
2. Group the months by 30 and 31 days.
3. What happens if no case matches and there is no `default`?
