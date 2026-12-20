---
title: Modulus operator
reviewed: 2026-12-20
reviewEveryMonths: 12
---

The modulus operator `%` gives the **remainder** after a division. It tells you what is left over.

## Think of sharing sweets

You have 17 sweets to share between 5 children. Each gets 3, and there are 2 left over. The `/` operator gives the 3 (how many each). The `%` operator gives the 2 (what is left). So `17 / 5` is `3`, and `17 % 5` is `2`.

## An example

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << 17 % 5 << endl;       // 2

    int n = 47;
    cout << n % 2 << endl;        // 1  (1 means odd, 0 means even)
    cout << n % 10 << endl;       // 7  (the last digit)
    cout << n / 10 << endl;       // 4  (everything except the last digit)

    int hour = 10;
    cout << (hour + 5) % 12 << endl;   // 3  (5 hours after 10 o'clock)
    return 0;
}
```

## What it is used for

- **Even or odd.** `n % 2` is `0` for even numbers and `1` for odd numbers.
- **Divisibility.** If `n % 3 == 0`, then `n` divides exactly by 3.
- **The last digit.** `n % 10` gives the last digit of a number, and `n / 10` removes it.
- **Wrapping around.** Clocks, days of the week and playlists all repeat. `(hour + 5) % 12` stays within 0 to 11, like a clock face.

## The rule to remember

The result of `a % b` is always smaller than `b`. So `x % 5` can only be `0`, `1`, `2`, `3` or `4`. That makes it perfect for keeping a number inside a range.

## Good to know

- **It works on whole numbers only.** `5.5 % 2` is an error in C++.
- **With negative numbers,** the answer takes the sign of the left number. For example, `-7 % 3` is `-1`.
- **Never use `% 0`.** Like dividing by zero, the result is undefined and the program may crash.

## Common mistakes

- **Using `%` on decimals.**
- **Thinking `%` is a percentage.** It is a remainder, not percent.

## Check yourself

What do `20 % 6`, `8 % 2` and `3 % 10` give? Which of them tells you that the first number divides exactly by the second?
