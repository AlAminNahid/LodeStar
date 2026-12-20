---
title: switch
reviewed: 2026-12-20
reviewEveryMonths: 12
---

A `switch` statement chooses what to run by comparing one value against a list of fixed options. It is a tidy alternative to a long `if`, `else if` chain when you are checking exact values.

## Think of a lift's buttons

You press `3` and the lift goes to floor 3. Press `1` and it goes to floor 1. Each button leads to one specific action. A `switch` works like that: one value comes in, and it jumps to the matching option.

## How it looks

```cpp
switch (value) {
    case 1:
        // runs when value is 1
        break;
    case 2:
        // runs when value is 2
        break;
    default:
        // runs when nothing else matches
}
```

- `switch (value)` is the thing being checked.
- Each `case` is one possible value.
- `break` says "stop here, leave the switch".
- `default` is like the final `else`. It runs if no case matched.

## An example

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
        case 6:
        case 7:
            cout << "Weekend" << endl;
            break;
        default:
            cout << "Another weekday" << endl;
    }
    return 0;
}
```

This prints `Wednesday`. If `day` were `7`, it would print `Weekend`. If it were `4`, it would print `Another weekday`.

Notice that `case 6:` and `case 7:` share one set of lines. Stacking cases like this lets several values do the same thing.

## The famous trap: forgetting break

Without `break`, the program does not stop at the matching case. It carries on and runs the code of the **next** cases as well, until it meets a `break`. This is called **fall-through**.

```cpp
int day = 1;
switch (day) {
    case 1: cout << "Monday ";      // no break here!
    case 2: cout << "Tuesday ";     // runs too
    default: cout << "Other";       // and this
}
```

For `day = 1` this prints `Monday Tuesday Other`. Almost always, that is a bug. Remember a `break` at the end of every case, unless you want the fall-through on purpose.

## What switch can and cannot check

- **It can check** whole numbers and single characters, like `case 'A':`.
- **It cannot check** decimals, strings or ranges. You cannot write `case score >= 90`. For those, use `if` and `else if`.
- **Each case must be a fixed value,** not a variable.

## switch or if?

- Use **`switch`** when you compare one value against several exact options, such as menu choices, days or grades like `'A'`.
- Use **`if`** when you need ranges (`score >= 90`), combined conditions or comparisons between variables.

## Good to know

- `default` is optional, but it is a good habit. It handles unexpected values.
- If you declare a variable inside a `case`, wrap that case in `{ }`, or the compiler complains.

## Common mistakes

- **Forgetting `break`.**
- **Trying to switch on a string or a decimal.**
- **Forgetting `default`,** so that unexpected values are silently ignored.

## Check yourself

A menu has choices `1` for "Start", `2` for "Options" and `3` for "Quit". Which would you use, `switch` or `if`? What would the `default` case be for?
